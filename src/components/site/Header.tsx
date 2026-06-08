import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/events", label: "Events" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-px mx-auto flex h-18 items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[image:var(--gradient-hero)] text-gold font-display font-bold">D</span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-navy tracking-tight">D'Informed Ways</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Limited</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/80 hover:text-navy transition-colors relative"
              activeProps={{ className: "text-navy [&]:after:content-[''] [&]:after:absolute [&]:after:-bottom-1 [&]:after:left-0 [&]:after:h-0.5 [&]:after:w-full [&]:after:bg-gold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground hover:brightness-105 transition shadow-[var(--shadow-gold)]"
        >
          Request Consultation
        </Link>
        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-navy"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-px mx-auto py-4 flex flex-col gap-2">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-foreground/80"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground"
            >
              Request Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
