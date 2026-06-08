import { Link } from "@tanstack/react-router";
import { Linkedin, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground mt-24">
      <div className="container-px mx-auto py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gold text-gold-foreground font-display font-bold">D</span>
            <span className="font-display font-bold tracking-tight">D'Informed Ways Limited</span>
          </div>
          <p className="mt-4 text-sm text-navy-foreground/70 leading-relaxed">
            Empowering people, transforming organizations and creating sustainable impact across Africa.
          </p>
          <div className="mt-5 flex gap-3">
            {[Linkedin, Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy-foreground/20 hover:bg-gold hover:text-gold-foreground hover:border-gold transition">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-gold">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-foreground/80">
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/services" className="hover:text-gold">Services</Link></li>
            <li><Link to="/academy" className="hover:text-gold">Training Academy</Link></li>
            <li><Link to="/projects" className="hover:text-gold">Projects</Link></li>
            <li><Link to="/blog" className="hover:text-gold">Knowledge Hub</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-gold">Reach Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/80">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 text-gold shrink-0" /> NDU, Ammasoma, Bayelsa State.</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 text-gold shrink-0" /> +234 (0) 802 302 1041</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 text-gold shrink-0" /> dinformedways@gmail.com</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-gold">Newsletter</h3>
          <p className="mt-4 text-sm text-navy-foreground/70">Insights, research and upcoming programs — straight to your inbox.</p>
          <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 rounded-l-md bg-navy-foreground/10 px-3 py-2.5 text-sm placeholder:text-navy-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button className="rounded-r-md bg-gold px-4 text-sm font-semibold text-gold-foreground hover:brightness-105">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="container-px mx-auto py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-navy-foreground/60">
          <p>© {new Date().getFullYear()} D'Informed Ways Limited. All rights reserved.</p>
          <p>Excellence • Integrity • Innovation • Impact</p>
        </div>
      </div>
    </footer>
  );
}
