import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About ClientCheck" },
      { name: "description", content: "ClientCheck is a free, open scam-client detector built by freelancers, for freelancers." },
    ],
  }),
});

function AboutPage() {
  return (
    <div>
      <section className="bg-hero border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">About</p>
          <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">
            Built because we kept getting scammed.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-6 text-lg text-muted-foreground">
          <p>
            Every freelancer has a story. The "CEO" who insisted on paying with a cashier's check.
            The "art director" who sent a $20k advance and asked for $4k back. The "wedding planner"
            from another country who needed a website for an event that didn't exist.
          </p>
          <p>
            ClientCheck started as a personal checklist taped to a desk. Then it became a Notion doc shared
            among friends. Today it's a free tool anyone can use — built from years of cataloguing the playbooks
            scammers actually use against independent professionals.
          </p>
          <p>
            We don't sell anything. We don't store your data. We just want fewer freelancers to lose a weekend
            to a fake client. If that's a goal you share, send the tool to a friend.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Link to="/detector" className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <h2 className="font-display text-xl font-semibold">Try the Detector</h2>
            <p className="mt-2 text-sm text-muted-foreground">Paste an inquiry, get a verdict.</p>
          </Link>
          <Link to="/red-flags" className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
            <h2 className="font-display text-xl font-semibold">Read the Red Flags</h2>
            <p className="mt-2 text-sm text-muted-foreground">The full catalog of scam patterns.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
