import { CheckCircle2, CircleAlert } from "lucide-react";

export function ActionFeedback({ result, error, detail }) {
  if (error) {
    return (
      <p className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive" role="alert">
        <CircleAlert aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
        <span>{error}</span>
      </p>
    );
  }

  if (!result) return null;

  return (
    <p className="flex items-start gap-2 rounded-lg bg-success/10 p-3 text-sm text-success" role="status">
      <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
      <span>{detail || "Workflow event accepted."} Event: {result.eventId}</span>
    </p>
  );
}
