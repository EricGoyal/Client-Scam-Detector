import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/red-flags")({
  component: RedFlagsPage,
  head: () => ({
    meta: [
      { title: "Client Scam Red Flags — ClientCheck" },
      { name: "description", content: "The complete catalog of red flags that signal a scam client. Learn to spot them in seconds." },
    ],
  }),
});

const flags = [
  {
    cat: "Communication",
    items: [
      ["Generic greeting", "“Dear sir/madam”, “Hello dear” — sent in bulk to many freelancers."],
      ["Bad grammar from a 'CEO'", "An executive of a US company writing in broken English is suspicious."],
      ["Refuses video calls", "Always “too busy” for a 15-minute Zoom — but happy to wire $20k."],
      ["Religious overload", "“God bless you” inserted everywhere is a classic 419-scam tell."],
    ],
  },
  {
    cat: "Money",
    items: [
      ["Cashier's checks", "Almost always fake. Bank holds the cash, then claws it back weeks later."],
      ["Overpayment + refund", "“Pay my agent the difference” — the original payment will bounce."],
      ["Crypto / gift cards only", "Irreversible payment methods are scammer favorites."],
      ["Huge budget, no scope", "$50k for an undefined project is bait for the eager freelancer."],
    ],
  },
  {
    cat: "Pressure tactics",
    items: [
      ["Extreme urgency", "“Need it by tomorrow” — designed to skip your due diligence."],
      ["Fake deadlines", "Tied to imaginary investors, board meetings, or product launches."],
      ["Guilt and pity", "Stories about being deaf, sick, or far away to avoid calls."],
    ],
  },
  {
    cat: "Identity",
    items: [
      ["Free email domain", "@gmail / @yahoo for a “Fortune 500 procurement officer”? No."],
      ["No web presence", "Real businesses leave LinkedIn, Crunchbase, and Google footprints."],
      ["Email/website mismatch", "“I'm from acme.com” but emails from a random Gmail."],
      ["Stolen logos", "Reverse image search the company logo — often lifted."],
    ],
  },
  {
    cat: "Project shape",
    items: [
      ["Vague brief", "“Build my project” with zero detail — scammer doesn't actually need the work."],
      ["Asks for free sample", "“Show me a working prototype first.” Hard pass."],
      ["Wants to send equipment", "“I'll ship the materials, you handle shipping costs.” Reshipping scam."],
    ],
  },
];

function RedFlagsPage() {
  return (
    <div>
      <section className="bg-hero border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Field Guide</p>
          <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">The Red Flags</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Every scam pattern we've seen, sorted by category. Memorize a few — you'll spot them in seconds forever.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="space-y-12">
          {flags.map((group) => (
            <div key={group.cat}>
              <h2 className="font-display text-2xl font-bold">
                <span className="text-primary">/</span> {group.cat}
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {group.items.map(([title, detail]) => (
                  <div key={title} className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
                    <h3 className="font-display text-base font-semibold">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
