import { inngest } from "./client.js";

const DEMO_RECORDS = [
  { id: "record-1", value: "  durable workflows  " },
  { id: "record-2", value: "  step retries  " },
  { id: "record-3", value: "  event approvals  " },
];

export const dataProcessor = inngest.createFunction(
  {
    id: "data-processor",
    name: "Three-step data processor",
    triggers: { event: "demo/data.process" },
  },
  async ({ event, step }) => {
    const source = event.data.source;
    const fetched = await step.run("fetch-source-data", async () => ({
      source,
      records: DEMO_RECORDS,
    }));

    const normalized = await step.run("normalize-records", async () =>
      fetched.records.map((record) => ({
        id: record.id,
        value: record.value.trim().toLowerCase(),
      })),
    );

    return step.run("summarize-results", async () => ({
      source: fetched.source,
      count: normalized.length,
      records: normalized,
      completedAt: new Date().toISOString(),
    }));
  },
);

export const rateLimitedEmailSender = inngest.createFunction(
  {
    id: "rate-limited-email-sender",
    name: "Rate-limited demo email sender",
    triggers: { event: "demo/email.send" },
  },
  async ({ event, step }) => {
    const results = [];

    for (const [index, email] of event.data.emails.entries()) {
      const result = await step.run(`simulate-email-${index + 1}`, async () => ({
        email,
        status: "simulated",
        sentAt: new Date().toISOString(),
      }));
      results.push(result);

      if (index < event.data.emails.length - 1) {
        await step.sleep(`wait-before-email-${index + 2}`, "2s");
      }
    }

    return { sent: results.length, results };
  },
);

export const approvalWorkflow = inngest.createFunction(
  {
    id: "approval-workflow",
    name: "Wait for human approval",
    triggers: { event: "demo/approval.requested" },
  },
  async ({ event, step }) => {
    const approval = await step.waitForEvent("wait-for-approval", {
      event: "demo/approval.responded",
      if: "async.data.requestId == event.data.requestId",
      timeout: "1h",
    });

    if (!approval) {
      return {
        requestId: event.data.requestId,
        status: "timed-out",
      };
    }

    return step.run("record-approval-decision", async () => ({
      requestId: event.data.requestId,
      decision: approval.data.decision,
      status: approval.data.decision === "approved" ? "approved" : "rejected",
      decidedAt: new Date().toISOString(),
    }));
  },
);

export const retryDemo = inngest.createFunction(
  {
    id: "retry-demo",
    name: "Retry and error handling demo",
    retries: 3,
    triggers: { event: "demo/retry.requested" },
  },
  async ({ event, step }) =>
    step.run("process-retry-demo", async () => {
      if (event.data.simulateFailure) {
        throw new Error("Intentional demo failure to show retry attempts.");
      }

      return {
        message: event.data.message,
        status: "completed",
        completedAt: new Date().toISOString(),
      };
    }),
);

export const delayedReminder = inngest.createFunction(
  {
    id: "delayed-reminder",
    name: "Delayed reminder",
    triggers: { event: "demo/reminder.requested" },
  },
  async ({ event, step }) => {
    await step.sleep("wait-before-reminder", `${event.data.delayMinutes}m`);

    return step.run("deliver-reminder", async () => ({
      message: event.data.message,
      status: "simulated",
      deliveredAt: new Date().toISOString(),
    }));
  },
);

async function buildReport(step) {
  return step.run("build-daily-report", async () => ({
    title: "Workflow activity report",
    generatedAt: new Date().toISOString(),
    summary: "The scheduled report workflow completed successfully.",
  }));
}

export const dailyReport = inngest.createFunction(
  {
    id: "daily-report",
    name: "Daily report generator",
    triggers: [
      { cron: "0 9 * * *" },
      { event: "demo/report.requested" },
    ],
  },
  async ({ step }) => buildReport(step),
);

export const workflowFunctions = [
  dataProcessor,
  rateLimitedEmailSender,
  approvalWorkflow,
  retryDemo,
  delayedReminder,
  dailyReport,
];
