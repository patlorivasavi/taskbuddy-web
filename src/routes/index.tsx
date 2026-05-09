import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Flow — Task management with focus" },
      { name: "description", content: "A modern task manager built for clarity. Real-time, beautifully simple." },
    ],
  }),
});

function Landing() {
  return (
    <div className="min-h-screen bg-background grain">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display font-bold">F</span>
          </div>
          <span className="font-display text-lg font-semibold">flow</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/auth" className="text-sm px-4 py-2 rounded-full hover:bg-muted transition">
            Sign in
          </Link>
          <Link
            to="/auth"
            search={{ mode: "signup" }}
            className="text-sm px-4 py-2 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition"
          >
            Get started
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-28 md:pb-36">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3 w-3 text-accent" /> Real-time. Focused. Yours.
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl lg:text-8xl">
            Tasks that
            <br />
            <span className="text-accent italic">actually</span> get done.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Flow is a quiet, focused task manager. Plan your day, track progress in real-time, and ship with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/auth"
              search={{ mode: "signup" }}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
            >
              Start for free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/auth"
              className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:bg-muted transition"
            >
              I have an account
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            { icon: CheckCircle2, title: "Crystal-clear status", body: "Pending, in progress, complete. Color-coded so you always know where you stand." },
            { icon: Zap, title: "Real-time updates", body: "Tasks sync instantly across every tab and device. No refresh required." },
            { icon: Sparkles, title: "Designed to delight", body: "Generous space, distinctive typography, and zero clutter. A joy to use daily." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="h-10 w-10 rounded-xl bg-accent/15 flex items-center justify-center text-accent">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
