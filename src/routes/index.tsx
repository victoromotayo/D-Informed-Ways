import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, GraduationCap, Users, Microscope, Briefcase, ClipboardList, Cpu, Compass, Building2,
  Award, BadgeCheck, Lightbulb, Target, Sparkles, Handshake, Quote, ChevronLeft, ChevronRight
} from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import heroImg from "@/assets/hero.jpg";
import patternImg from "@/assets/pattern.jpg";
import trainingImg from "@/assets/training.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D'Informed Ways Limited — Empowering People, Transforming Organizations" },
      { name: "description", content: "Professional training, consultancy, research, business development and technology solutions for individuals, organizations and governments." },
      { property: "og:title", content: "D'Informed Ways Limited" },
      { property: "og:description", content: "Empowering people, transforming organizations, creating sustainable impact." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Counter({ to, suffix = "+" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

const services = [
  { icon: GraduationCap, title: "Professional Training", desc: "Industry-grade certifications, executive education and corporate learning programs." },
  { icon: Users, title: "Human Capital Development", desc: "Talent strategy, performance systems and workforce transformation." },
  { icon: Microscope, title: "Research & Development", desc: "Applied research, feasibility studies, data analysis and policy briefs." },
  { icon: Briefcase, title: "Business Consultancy", desc: "Strategy, growth advisory and operational excellence for enterprises." },
  { icon: ClipboardList, title: "Project Management", desc: "End-to-end planning, implementation, monitoring and evaluation." },
  { icon: Cpu, title: "Technology Solutions", desc: "Digital transformation, LMS, AI integration and product engineering." },
  { icon: Compass, title: "Career Development", desc: "Coaching, mentoring and pathway design for professionals at every level." },
  { icon: Building2, title: "Organizational Development", desc: "Culture, structure and capability building for sustainable performance." },
];

const why = [
  { icon: Award, title: "Industry Expertise" },
  { icon: BadgeCheck, title: "Experienced Consultants" },
  { icon: Target, title: "Practical Solutions" },
  { icon: Sparkles, title: "Innovative Methodologies" },
  { icon: Lightbulb, title: "Result-Oriented Approach" },
  { icon: Handshake, title: "Client-Centered Services" },
];

const testimonials = [
  { quote: "D'Informed Ways redefined our leadership pipeline. The depth of expertise and care for outcomes is unmatched.", name: "Adaeze O.", role: "HR Director, Pan-African Bank" },
  { quote: "Their consultants delivered a strategy that increased our operational efficiency by 38% in twelve months.", name: "Tunde A.", role: "COO, Logistics Group" },
  { quote: "The training program transformed our team's mindset around digital and customer-centricity.", name: "Dr. Ifeoma N.", role: "Director General, Public Agency" },
];

function Index() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Executive boardroom training" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
        <div className="container-px mx-auto relative py-28 md:py-40 text-navy-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">D'Informed Ways Limited</p>
          <h1 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight max-w-5xl">
            Empowering People, Transforming Organizations, <span className="text-gold">Creating Sustainable Impact</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-navy-foreground/85">
            Professional training, consultancy, research, business development and technology solutions for individuals, organizations and governments.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/services" className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)] hover:brightness-105 transition">
              Explore Our Services <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/30 bg-navy-foreground/5 backdrop-blur px-6 py-3.5 text-sm font-semibold text-navy-foreground hover:bg-navy-foreground/10 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-secondary">
        <div className="container-px mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            { v: 15, s: "+", l: "Years of Experience" },
            { v: 12500, s: "+", l: "Professionals Trained" },
            { v: 320, s: "+", l: "Projects Completed" },
            { v: 180, s: "+", l: "Corporate Clients" },
          ].map((s) => (
            <div key={s.l} className="p-8 md:p-12 text-center">
              <p className="font-display text-4xl md:text-5xl font-bold text-navy">
                <Counter to={s.v} suffix={s.s} />
              </p>
              <p className="mt-2 text-xs md:text-sm uppercase tracking-wider text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SNAPSHOT */}
      <section className="container-px mx-auto py-24 md:py-32 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">About Us</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-navy">A multidisciplinary partner for capacity and growth.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            D'Informed Ways Limited is committed to empowering individuals, institutions, businesses, government agencies and communities through knowledge, innovation, skills development and strategic solutions.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              { t: "Our Mission", d: "Innovative training, consultancy, research and technology that foster sustainable growth." },
              { t: "Our Vision", d: "A leading African knowledge-based organization transforming lives and institutions." },
            ].map((c) => (
              <div key={c.t} className="rounded-lg border border-border bg-card p-5">
                <p className="font-display font-semibold text-navy">{c.t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-navy font-semibold hover:text-gold">
            Learn more about us <ArrowRight size={16} />
          </Link>
        </div>
        <div className="relative">
          <img src={trainingImg} width={1400} height={900} loading="lazy" alt="Training workshop" className="rounded-2xl shadow-[var(--shadow-elegant)] object-cover aspect-[5/4] w-full" />
          <div className="absolute -bottom-6 -left-6 hidden md:block w-48 h-48 rounded-2xl bg-[image:var(--gradient-gold)] -z-0" />
          <img src={patternImg} width={1600} height={900} loading="lazy" alt="" className="absolute -top-6 -right-6 hidden md:block w-40 h-40 rounded-2xl object-cover opacity-90 -z-0" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="container-px mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">What we do</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-navy">Services built for measurable impact</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.title} className="group rounded-xl bg-card p-7 border border-border hover:border-gold hover:-translate-y-1 transition-all duration-300 hover:shadow-[var(--shadow-elegant)]">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold group-hover:bg-gold group-hover:text-gold-foreground transition">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 font-display font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container-px mx-auto py-24 md:py-32">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Why choose us</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-navy">A partnership built on excellence.</h2>
            <p className="mt-5 text-muted-foreground">We pair deep industry expertise with practical, result-oriented methodologies to deliver outcomes that compound.</p>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {why.map((w) => (
              <div key={w.title} className="rounded-xl border border-border p-6 hover:bg-navy hover:text-navy-foreground hover:border-navy transition group">
                <w.icon size={28} className="text-gold" />
                <p className="mt-4 font-display font-semibold">{w.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-navy text-navy-foreground py-24 md:py-32 relative overflow-hidden">
        <img src={patternImg} alt="" loading="lazy" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="container-px mx-auto relative">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold text-center">Testimonials</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-center max-w-3xl mx-auto">What our clients say about working with us</h2>
          <div className="mt-12 max-w-3xl mx-auto text-center">
            <Quote className="mx-auto text-gold" size={36} />
            <p className="mt-6 text-xl md:text-2xl font-display leading-relaxed">"{testimonials[t].quote}"</p>
            <p className="mt-6 font-semibold text-gold">{testimonials[t].name}</p>
            <p className="text-sm text-navy-foreground/70">{testimonials[t].role}</p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button aria-label="Previous" onClick={() => setT((x) => (x - 1 + testimonials.length) % testimonials.length)} className="h-10 w-10 rounded-full border border-navy-foreground/30 inline-flex items-center justify-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition">
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all ${i === t ? "w-8 bg-gold" : "w-1.5 bg-navy-foreground/30"}`} />
                ))}
              </div>
              <button aria-label="Next" onClick={() => setT((x) => (x + 1) % testimonials.length)} className="h-10 w-10 rounded-full border border-navy-foreground/30 inline-flex items-center justify-center hover:bg-gold hover:text-gold-foreground hover:border-gold transition">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto py-24 md:py-32">
        <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 md:p-16 text-navy-foreground">
          <img src={patternImg} alt="" loading="lazy" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">Let's build capacity and create impact — together.</h2>
              <p className="mt-4 text-navy-foreground/80 max-w-xl">Tell us about your goals. Our consultants will craft a tailored proposal within 48 hours.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)] hover:brightness-105 transition self-start md:self-center">
              Request Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
