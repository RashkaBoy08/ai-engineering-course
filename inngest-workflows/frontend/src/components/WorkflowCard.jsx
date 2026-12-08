import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card.jsx";

export function WorkflowCard({
  number,
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="mb-2 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
            <Icon aria-hidden="true" size={19} />
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {number}
          </span>
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        {children}
        <a
          className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href="http://localhost:8288"
          target="_blank"
          rel="noreferrer"
        >
          Inspect in Inngest <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      </CardContent>
    </Card>
  );
}
