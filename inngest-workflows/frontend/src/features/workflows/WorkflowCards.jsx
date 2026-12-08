import { useState } from "react";
import {
  Activity,
  Clock3,
  FileClock,
  Mail,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { ActionFeedback } from "../../components/ActionFeedback.jsx";
import { WorkflowCard } from "../../components/WorkflowCard.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import { Textarea } from "../../components/ui/textarea.jsx";
import { useWorkflowAction } from "../../hooks/useWorkflowAction.js";

function DataProcessorCard() {
  const { isPending, result, error, run } = useWorkflowAction();
  const [source, setSource] = useState("api");

  return (
    <WorkflowCard
      number="01"
      title="Three-step data processor"
      description="Fetch sample records, normalize them, then summarize the result."
      icon={Workflow}
    >
      <form
        className="mt-1 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          void run("data-processor", { source });
        }}
      >
        <label className="field-label" htmlFor="data-source">Data source</label>
        <Input
          id="data-source"
          maxLength={80}
          onChange={(event) => setSource(event.target.value)}
          required
          value={source}
        />
        <Button className="w-full" disabled={isPending} type="submit">
          {isPending ? "Queueing…" : "Run pipeline"}
        </Button>
      </form>
      <ActionFeedback error={error} result={result} />
    </WorkflowCard>
  );
}

function EmailSenderCard() {
  const { isPending, result, error, run } = useWorkflowAction();
  const [emails, setEmails] = useState(
    "alice@example.com\nbob@example.com\ncharlie@example.com",
  );

  return (
    <WorkflowCard
      number="02"
      title="Rate-limited email sender"
      description="Simulate delivery with a durable two-second pause between recipients."
      icon={Mail}
    >
      <form
        className="mt-1 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          void run("email-sender", {
            emails: emails.split(/\r?\n/).map((email) => email.trim()).filter(Boolean),
          });
        }}
      >
        <label className="field-label" htmlFor="email-list">
          Recipients <span className="font-normal text-muted-foreground">(one per line, up to 10)</span>
        </label>
        <Textarea
          id="email-list"
          onChange={(event) => setEmails(event.target.value)}
          required
          value={emails}
        />
        <Button className="w-full" disabled={isPending} type="submit">
          {isPending ? "Queueing…" : "Start simulated send"}
        </Button>
      </form>
      <ActionFeedback error={error} result={result} />
    </WorkflowCard>
  );
}

function ApprovalCard() {
  const { isPending, result, error, run, setResult } = useWorkflowAction();
  const [decisionPending, setDecisionPending] = useState(false);
  const [decisionError, setDecisionError] = useState("");

  async function respond(decision) {
    setDecisionPending(true);
    setDecisionError("");

    try {
      const response = await fetch(
        `/api/workflows/approval/${encodeURIComponent(result.requestId)}/respond`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ decision }),
        },
      );
      const responseBody = await response.json();
      if (!response.ok) {
        throw new Error(responseBody.error || "Could not send the approval.");
      }
      setResult({ ...result, decisionSent: decision });
    } catch (requestError) {
      setDecisionError(requestError.message);
    } finally {
      setDecisionPending(false);
    }
  }

  return (
    <WorkflowCard
      number="03"
      title="Human approval"
      description="Pause a run until an approval or rejection event resumes it."
      icon={ShieldCheck}
    >
      <div className="mt-1 space-y-3">
        <p className="text-sm leading-6 text-muted-foreground">
          Start a request, then approve or reject it. The wait step times out after one hour.
        </p>
        <Button
          className="w-full"
          disabled={isPending || Boolean(result?.decisionSent)}
          onClick={() => void run("approval")}
          type="button"
          variant="secondary"
        >
          {isPending ? "Starting…" : result?.requestId ? "Request started" : "Start approval"}
        </Button>
        {result?.requestId && (
          <div className="space-y-2 rounded-lg border border-border bg-muted/40 p-3">
            <p className="break-all font-mono text-xs text-muted-foreground">
              Request: {result.requestId}
            </p>
            <p className="text-xs leading-5 text-muted-foreground">
              Confirm the run is waiting in Inngest before sending your decision.
            </p>
            {!result.decisionSent ? (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  disabled={decisionPending}
                  onClick={() => void respond("approved")}
                  size="sm"
                  type="button"
                >
                  Approve
                </Button>
                <Button
                  disabled={decisionPending}
                  onClick={() => void respond("rejected")}
                  size="sm"
                  type="button"
                  variant="secondary"
                >
                  Reject
                </Button>
              </div>
            ) : (
              <p className="text-sm font-medium text-primary" role="status">
                {result.decisionSent === "approved" ? "Approval" : "Rejection"} event sent.
              </p>
            )}
          </div>
        )}
        <ActionFeedback error={error || decisionError} result={result?.eventId ? result : null} />
      </div>
    </WorkflowCard>
  );
}

function RetryCard() {
  const { isPending, result, error, run } = useWorkflowAction();
  const [simulateFailure, setSimulateFailure] = useState(false);

  return (
    <WorkflowCard
      number="04"
      title="Retries and errors"
      description="This function has three retries; optionally inject a repeatable failure."
      icon={Activity}
    >
      <div className="mt-1 space-y-3">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-muted-foreground">
          <input
            checked={simulateFailure}
            className="mt-1 accent-primary"
            onChange={(event) => setSimulateFailure(event.target.checked)}
            type="checkbox"
          />
          Simulate a failure to watch the retries end in a failed run
        </label>
        <Button
          className="w-full"
          disabled={isPending}
          onClick={() =>
            void run("retry", {
              message: "Retry workflow completed.",
              simulateFailure,
            })
          }
          type="button"
          variant="secondary"
        >
          {isPending ? "Queueing…" : "Run retry demo"}
        </Button>
      </div>
      <ActionFeedback error={error} result={result} />
    </WorkflowCard>
  );
}

function ReminderCard() {
  const { isPending, result, error, run } = useWorkflowAction();
  const [message, setMessage] = useState("Don't forget the meeting!");
  const [delayMinutes, setDelayMinutes] = useState(1);

  return (
    <WorkflowCard
      number="05"
      title="Delayed reminder"
      description="Sleep for a chosen duration, then simulate delivering a reminder."
      icon={Clock3}
    >
      <form
        className="mt-1 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          void run("reminder", { message, delayMinutes: Number(delayMinutes) });
        }}
      >
        <label className="field-label" htmlFor="reminder-message">Reminder text</label>
        <Input
          id="reminder-message"
          maxLength={200}
          onChange={(event) => setMessage(event.target.value)}
          required
          value={message}
        />
        <label className="field-label" htmlFor="reminder-delay">Delay (1–60 minutes)</label>
        <Input
          id="reminder-delay"
          max={60}
          min={1}
          onChange={(event) => setDelayMinutes(event.target.value)}
          required
          type="number"
          value={delayMinutes}
        />
        <Button className="w-full" disabled={isPending} type="submit">
          {isPending ? "Scheduling…" : "Schedule reminder"}
        </Button>
      </form>
      <ActionFeedback error={error} result={result} />
    </WorkflowCard>
  );
}

function ReportCard() {
  const { isPending, result, error, run } = useWorkflowAction();

  return (
    <WorkflowCard
      number="06"
      title="Daily report"
      description="Runs at 09:00 UTC daily, or trigger it now to inspect a run."
      icon={FileClock}
    >
      <div className="mt-1 space-y-3">
        <div className="rounded-lg border border-border bg-muted/40 p-3">
          <p className="font-mono text-sm text-foreground">0 9 * * *</p>
          <p className="mt-1 text-xs text-muted-foreground">Every day at 09:00 UTC</p>
        </div>
        <Button
          className="w-full"
          disabled={isPending}
          onClick={() => void run("report")}
          type="button"
          variant="secondary"
        >
          {isPending ? "Queueing…" : "Generate report now"}
        </Button>
      </div>
      <ActionFeedback error={error} result={result} />
    </WorkflowCard>
  );
}

export function WorkflowCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <DataProcessorCard />
      <EmailSenderCard />
      <ApprovalCard />
      <RetryCard />
      <ReminderCard />
      <ReportCard />
    </div>
  );
}
