import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Search, AlertTriangle, Zap, Lock, FileWarning } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ClientCheck — Detect Scam Clients in Seconds" },
      { name: "description", content: "Paste any client inquiry and instantly see red flags. Free scam detector for freelancers, designers, developers and agencies." },
    ],
  }),
});

const features = [
  { icon: Search, title: "Instant Analysis", desc: "Paste an inquiry, get a verdict in under a second. No signup." },
  { icon: AlertTriangle, title: "Red Flag Library", desc: "Trained on hundreds of real freelancer scam templates from 2015–2025." },
  { icon: ShieldCheck, title: "Verdict + Score", desc: "Clear 0–100 risk score with explanations for every flag." },
  { icon: Zap, title: "Works Offline", desc: "All checks run in your browser. Your client data never leaves your device." },
  { icon: Lock, title: "Privacy First", desc: "No tracking, no accounts, no databases. Built for paranoid pros." },
  { icon: FileWarning, title: "Education Built In", desc: "Learn the playbooks scammers use so you spot them next time too." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-noise opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              FREE · No signup · Runs in your browser
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight md:text-7xl">
              Is this client <span className="bg-warning-gradient bg-clip-text text-transparent">real or a scam?</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Paste any suspicious client inquiry. Get an instant red-flag report,
              risk score, and a clear verdict — built from 10 years of freelancer scam patterns.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link
                to="/detector"
                className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                Analyze a Client →
              </Link>
              <Link
                to="/red-flags"
                className="rounded-lg border border-border bg-secondary px-6 py-3 font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Browse the Red Flags
              </Link>
            </div>
            <p className="mt-8 font-mono text-xs text-muted-foreground">
              Used by freelancers in 40+ countries · 0 emails collected
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Why ClientCheck</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Stop wasting hours on fake leads.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Most freelancer scams follow predictable templates. We catch the patterns before you waste time on a "client" who'll never pay.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-elegant">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
          {[
            { n: "73%", l: "of freelancers report receiving scam inquiries monthly" },
            { n: "$2.4k", l: "average loss per successful freelance scam (FTC data)" },
            { n: "<1s", l: "average time ClientCheck needs to flag a known pattern" },
          ].map((s) => (
            <div key={s.n}>
              <p className="font-display text-5xl font-bold text-primary">{s.n}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Got a sketchy email open right now?
        </h2>
        <p className="mt-4 text-muted-foreground">Paste it in. Find out in seconds.</p>
        <Link
          to="/detector"
          className="mt-8 inline-block rounded-lg bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
        >
          Run a Free Check
        </Link>
      </section>
    </>
  );
}
