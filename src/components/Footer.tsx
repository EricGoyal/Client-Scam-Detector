import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold">ClientCheck</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Detect scam clients before they waste your time.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Product</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/detector" className="hover:text-primary">Detector</Link></li>
            <li><Link to="/red-flags" className="hover:text-primary">Red Flags Guide</Link></li>
            <li><Link to="/how-it-works" className="hover:text-primary">How it works</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Disclaimer</p>
          <p className="mt-3 text-xs text-muted-foreground">
            ClientCheck offers heuristic guidance, not legal or financial advice. Always trust your instincts.
          </p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ClientCheck. All rights reserved.
      </div>
    </footer>
  );
}
