import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { detectScam, type ClientInput, type DetectionResult } from "@/lib/scamDetector";
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldX, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/detector")({
  component: DetectorPage,
  head: () => ({
    meta: [
      { title: "Scam Client Detector — ClientCheck" },
      { name: "description", content: "Paste a client inquiry and get an instant scam-risk report with red flags and a verdict." },
    ],
  }),
});

const empty: ClientInput = {
  name: "", email: "", phoneNumber: "", company: "", website: "", country: "",
  budget: "", message: "", paymentMethod: "", timeline: "", projectDuration: "",
};

const sample: ClientInput = {
  name: "Mr. James Walker",
  email: "jameswalker22987@gmail.com",
  phoneNumber: "(123) 456-7890",
  company: "",
  website: "",
  country: "United Kingdom",
  budget: "$80,000",
  message:
    "hello dear, i hope this email finds you well. i need you to design website for my project. it is urgent and need it asap. i will pay you via cashier check. my agent will pick it up. god bless you.",
  paymentMethod: "Cashier check",
  timeline: "24 hours",
  projectDuration: "1 year",
};

function DetectorPage() {
  const [input, setInput] = useState<ClientInput>(empty);
  const [result, setResult] = useState<DetectionResult | null>(null);

  const update = (k: keyof ClientInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setInput((s) => ({ ...s, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(detectScam(input));
    setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const reset = () => { setInput(empty); setResult(null); };

  return (
    <div className="bg-hero">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">The Detector</p>
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">Paste your client. Get the truth.</h1>
          <p className="mt-3 text-muted-foreground">
            Fill what you know — even partial info works. Everything stays in your browser.
          </p>
          <button
            onClick={() => setInput(sample)}
            className="mt-4 rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            Try with a sample scam email
          </button>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-elegant md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Client name" value={input.name} onChange={update("name")} placeholder="John Doe" />
            <Field label="Email" value={input.email} onChange={update("email")} placeholder="john@company.com" />
            <Field label="Phone Number" value={input.phoneNumber} onChange={update("phoneNumber")} placeholder="(123) 456-7890" />
            <Field label="Project Duration" value={input.projectDuration} onChange={update("projectDuration")} placeholder="1 year" />
            <Field label="Company" value={input.company} onChange={update("company")} placeholder="Acme Inc." />
            <Field label="Website" value={input.website} onChange={update("website")} placeholder="acme.com" />
            <Field label="Country" value={input.country} onChange={update("country")} placeholder="United States" />
            <Field label="Stated budget" value={input.budget} onChange={update("budget")} placeholder="$5,000" />
            <Field label="Payment method offered" value={input.paymentMethod} onChange={update("paymentMethod")} placeholder="Bank wire, PayPal, crypto…" />
            <Field label="Timeline" value={input.timeline} onChange={update("timeline")} placeholder="2 weeks" />
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-sm font-medium text-foreground">Their message</label>
            <textarea
              value={input.message}
              onChange={update("message")}
              rows={8}
              placeholder="Paste the full email or DM here…"
              className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              Analyze Now
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
            >
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>
        </form>

        {result && <ResultCard result={result} />}
      </div>
    </div>
  );
}

function Field(props: { label: string; value: string; onChange: React.ChangeEventHandler<HTMLInputElement>; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{props.label}</label>
      <input
        type="text"
        value={props.value}
        onChange={props.onChange}
        placeholder={props.placeholder}
        className="w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}

function ResultCard({ result }: { result: DetectionResult }) {
  const { score, verdict, flags } = result;
  const tone =
    score >= 70 ? { color: "text-destructive", bar: "bg-destructive", icon: ShieldX, ring: "border-destructive/40" }
    : score >= 45 ? { color: "text-destructive", bar: "bg-destructive", icon: ShieldAlert, ring: "border-destructive/30" }
    : score >= 20 ? { color: "text-primary", bar: "bg-primary", icon: AlertTriangle, ring: "border-primary/40" }
    : { color: "text-success", bar: "bg-success", icon: CheckCircle2, ring: "border-success/40" };
  const Icon = tone.icon;

  return (
    <div id="result" className={`mt-10 rounded-2xl border-2 ${tone.ring} bg-card p-6 shadow-elegant md:p-8`}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className={`grid h-14 w-14 place-items-center rounded-full bg-card ${tone.color} border ${tone.ring}`}>
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Verdict</p>
            <h2 className={`font-display text-3xl font-bold ${tone.color}`}>{verdict}</h2>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Risk Score</p>
          <p className={`font-display text-5xl font-bold ${tone.color}`}>{score}<span className="text-lg text-muted-foreground">/100</span></p>
        </div>
      </div>

      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div className={`h-full ${tone.bar} transition-all`} style={{ width: `${score}%` }} />
      </div>

      <div className="mt-8">
        <h3 className="font-display text-lg font-semibold">{flags.length} signals detected</h3>
        <ul className="mt-4 space-y-3">
          {flags.map((f, i) => (
            <li key={i} className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-4">
              <span className={`mt-1 inline-block h-2 w-2 shrink-0 rounded-full ${
                f.level === "high" ? "bg-destructive" :
                f.level === "medium" ? "bg-primary" :
                f.level === "low" ? "bg-muted-foreground" : "bg-success"
              }`} />
              <div>
                <p className="font-medium text-foreground">{f.title}</p>
                <p className="text-sm text-muted-foreground">{f.detail}</p>
              </div>
              <span className="ml-auto rounded-md border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {f.level}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
