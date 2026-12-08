import { randomUUID } from "node:crypto";
import express from "express";
import { serve } from "inngest/express";
import { inngest } from "./inngest/client.js";
import { workflowFunctions } from "./inngest/functions.js";
import {
  HttpError,
  requireText,
  validateDecision,
  validateDelayMinutes,
  validateEmails,
  validateOptionalBoolean,
} from "./validation.js";

const app = express();
const port = Number(process.env.PORT) || 3001;
const host = process.env.HOST || "127.0.0.1";

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/workflows/data-processor", async (request, response, next) => {
  try {
    const source = requireText(request.body?.source, "Source", 80);
    const result = await inngest.send({
      name: "demo/data.process",
      data: { source },
    });
    response.status(202).json({ accepted: true, eventId: result.ids[0] });
  } catch (error) {
    next(error);
  }
});

app.post("/api/workflows/email-sender", async (request, response, next) => {
  try {
    const emails = validateEmails(request.body?.emails);
    const result = await inngest.send({
      name: "demo/email.send",
      data: { emails },
    });
    response.status(202).json({ accepted: true, eventId: result.ids[0] });
  } catch (error) {
    next(error);
  }
});

app.post("/api/workflows/approval", async (_request, response, next) => {
  try {
    const requestId = randomUUID();
    const result = await inngest.send({
      name: "demo/approval.requested",
      data: { requestId },
    });
    response.status(202).json({
      accepted: true,
      requestId,
      eventId: result.ids[0],
    });
  } catch (error) {
    next(error);
  }
});

app.post(
  "/api/workflows/approval/:requestId/respond",
  async (request, response, next) => {
    try {
      const requestId = requireText(request.params.requestId, "Request ID", 80);
      const decision = validateDecision(request.body?.decision);
      const result = await inngest.send({
        name: "demo/approval.responded",
        data: { requestId, decision },
      });
      response.status(202).json({ accepted: true, eventId: result.ids[0] });
    } catch (error) {
      next(error);
    }
  },
);

app.post("/api/workflows/retry", async (request, response, next) => {
  try {
    const message = requireText(request.body?.message, "Message", 200);
    const simulateFailure = validateOptionalBoolean(
      request.body?.simulateFailure,
      "simulateFailure",
    );
    const result = await inngest.send({
      name: "demo/retry.requested",
      data: { message, simulateFailure },
    });
    response.status(202).json({ accepted: true, eventId: result.ids[0] });
  } catch (error) {
    next(error);
  }
});

app.post("/api/workflows/reminder", async (request, response, next) => {
  try {
    const message = requireText(request.body?.message, "Message", 200);
    const delayMinutes = validateDelayMinutes(request.body?.delayMinutes);
    const result = await inngest.send({
      name: "demo/reminder.requested",
      data: { message, delayMinutes },
    });
    response.status(202).json({ accepted: true, eventId: result.ids[0] });
  } catch (error) {
    next(error);
  }
});

app.post("/api/workflows/report", async (_request, response, next) => {
  try {
    const result = await inngest.send({ name: "demo/report.requested", data: {} });
    response.status(202).json({ accepted: true, eventId: result.ids[0] });
  } catch (error) {
    next(error);
  }
});

app.use(
  "/api/inngest",
  serve({ client: inngest, functions: workflowFunctions }),
);

app.use((_request, response) => {
  response.status(404).json({ error: "Not found." });
});

app.use((error, _request, response, _next) => {
  const status =
    error instanceof HttpError
      ? error.status
      : Number.isInteger(error.status) && error.status >= 400 && error.status < 500
        ? error.status
        : 500;
  const message =
    status === 500 ? "The request could not be completed." : error.message;

  if (status === 500) {
    console.error("Workflow API error:", error);
  }

  response.status(status).json({ error: message });
});

app.listen(port, host, () => {
  console.log(`Workflow API listening on http://localhost:${port}`);
});
