import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorks,
  head: () => ({
    meta: [
      { title: "How ClientCheck Works" },
      { name: "description", content: "ClientCheck analyzes client inquiries against known scam patterns. Here's the method." },
    ],
  }),
});

const steps = [
  { n: "01", title: "You paste the inquiry", desc: "Email, DM, contact-form submission — anything a client sent you." },
  { n: "02", title: "We extract signals", desc: "Email domain, writing style, payment method, urgency cues, project specificity." },
  { n: "03", title: "We score against known patterns", desc: "Each signal compared against a library of documented freelancer scam templates." },
  { n: "04", title: "You get a verdict", desc: "A 0–100 risk score, plain-English explanations for each flag, and a clear recommendation." },
];

function HowItWorks() {
  return (
    <div>
      <section className="bg-hero border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">The Method</p>
          <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">How it works</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            No AI hallucinations. No black box. Just deterministic checks against documented scam patterns.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-6">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-6 rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-3xl font-bold text-primary">{s.n}</p>
              <div>
                <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                <p className="mt-1 text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-primary/30 bg-primary/5 p-8">
          <h2 className="font-display text-2xl font-bold">Privacy by design</h2>
          <p className="mt-3 text-muted-foreground">
            Every analysis runs entirely in your browser. We don't have a server that sees your client data. We don't have analytics tracking what you paste.
            We don't have an account system because we don't want to know who you are.
          </p>
          <Link to="/detector" className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-glow">
            Try the Detector →
          </Link>
        </div>
      </section>
    </div>
  );
}
