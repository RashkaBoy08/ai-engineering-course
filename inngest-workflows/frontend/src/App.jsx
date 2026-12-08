import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CircleDot,
  Command,
  ExternalLink,
  Layers3,
  Radio,
  Workflow,
} from "lucide-react";
import { WorkflowCards } from "./features/workflows/WorkflowCards.jsx";
import { Button } from "./components/ui/button.jsx";

function App() {
  const [activeSection, setActiveSection] = useState("workflows");
  const sections = [
    { id: "workflows", label: "Workflows", icon: Workflow },
    { id: "concepts", label: "Key concepts", icon: Layers3 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-border px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Command aria-hidden="true" size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold">Workflow Lab</p>
            <p className="text-xs text-muted-foreground">Inngest playground</p>
          </div>
        </div>
        <div className="px-3 py-6">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Learn
          </p>
          <nav aria-label="Main navigation" className="space-y-1">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                aria-current={activeSection === id ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeSection === id
                    ? "bg-accent font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                key={id}
                onClick={() => setActiveSection(id)}
                type="button"
              >
                <Icon aria-hidden="true" size={17} />
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <div className="flex items-center gap-2 text-xs font-medium">
              <CircleDot aria-hidden="true" className="text-success" size={14} />
              Local learning mode
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Email and report actions are simulated. No external service is contacted.
            </p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hidden sm:inline">Learning space</span>
            <span className="hidden sm:inline">/</span>
            <span className="font-medium text-foreground">
              {activeSection === "workflows" ? "Workflow examples" : "Key concepts"}
            </span>
          </div>
          <Button asChild size="sm" variant="secondary">
            <a href="http://localhost:8288" target="_blank" rel="noreferrer">
              <Radio aria-hidden="true" size={15} />
              <span className="hidden sm:inline">Open Inngest Dev Server</span>
              <span className="sm:hidden">Inngest</span>
              <ExternalLink aria-hidden="true" size={13} />
            </a>
          </Button>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 md:py-10">
          {activeSection === "workflows" ? (
            <>
              <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    Durable workflows, made visible
                  </div>
                  <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    Build workflows that{" "}
                    <span className="text-primary">keep their place.</span>
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground md:text-base">
                    Run each example, then inspect its steps, waits, and retries in the Inngest Dev Server.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
                  <Check aria-hidden="true" className="text-success" size={15} />
                  <span>6 examples ready to explore</span>
                </div>
              </section>
              <WorkflowCards />
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <CircleDot aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={16} />
                <p className="text-sm leading-6 text-muted-foreground">
                  Events are queued through the local backend. Open the Dev Server to watch each durable step and inspect run details.
                  <a
                    className="ml-1 inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    href="http://localhost:8288"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Open runs <ArrowUpRight aria-hidden="true" size={13} />
                  </a>
                </p>
              </div>
            </>
          ) : (
            <section className="max-w-3xl">
              <div className="mb-8">
                <p className="text-sm font-medium text-primary">A quick guide</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                  Key workflow concepts
                </h1>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Inngest checkpoints completed steps so a retry can continue from the last successful step.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  ["step.run()", "Runs a named unit of work and saves its result. Later steps can use that result."],
                  ["step.sleep()", "Pauses a run without keeping a server process busy, then resumes after the chosen duration."],
                  ["step.waitForEvent()", "Pauses until a matching event arrives or its timeout expires; useful for approvals."],
                  ["Retries", "A failed function retries automatically. The retry example sets three retries and can inject a failure."],
                  ["Cron triggers", "The daily report is scheduled for 09:00 UTC and can also be triggered manually from Workflows."],
                ].map(([title, description]) => (
                  <article className="rounded-xl border border-border bg-card p-5" key={title}>
                    <h2 className="font-mono text-sm font-semibold text-primary">{title}</h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                  </article>
                ))}
              </div>
              <Button
                className="mt-6"
                onClick={() => setActiveSection("workflows")}
                type="button"
                variant="secondary"
              >
                Explore workflows
              </Button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
