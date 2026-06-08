import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { GraduationCap, Briefcase, Microscope, Cpu, ClipboardList, Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — D'Informed Ways Limited" },
      { name: "description", content: "Training, consultancy, research, technology and project management services tailored to your goals." },
      { property: "og:title", content: "Our Services" },
      { property: "og:description", content: "Capacity development, consultancy, research and technology services." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const groups = [
  {
    icon: GraduationCap,
    title: "Training & Capacity Building",
    desc: "From leadership pipelines to technical certifications, we build skills that move the needle.",
    items: ["Leadership Development", "Professional Certifications", "Corporate Training", "Executive Education", "Technical Training"],
  },
  {
    icon: Briefcase,
    title: "Consultancy Services",
    desc: "Strategy and advisory that translates ambition into operating reality.",
    items: ["Business Development", "Organizational Development", "Strategic Planning", "Policy Development", "Monitoring & Evaluation"],
  },
  {
    icon: Microscope,
    title: "Research Services",
    desc: "Evidence-based insight to inform bold decisions and credible policy.",
    items: ["Academic Research", "Feasibility Studies", "Market Research", "Data Analysis"],
  },
  {
    icon: Cpu,
    title: "Technology Services",
    desc: "Digital products, platforms and AI capability to modernize your operations.",
    items: ["Digital Transformation", "Website Development", "Learning Management Systems", "AI Integration", "Digital Skills Training"],
  },
  {
    icon: ClipboardList,
    title: "Project Management Services",
    desc: "Disciplined execution from concept to verified outcomes.",
    items: ["Planning", "Implementation", "Monitoring", "Evaluation"],
  },
];

function Services() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Services" title="Comprehensive solutions across training, consulting, research and technology." subtitle="Each engagement is tailored to your context, executed by senior practitioners and measured against clear outcomes." />

      <section className="container-px mx-auto py-20 md:py-28 space-y-20">
        {groups.map((g, idx) => (
          <article key={g.title} id={g.title.toLowerCase().replace(/\s+/g, "-")} className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-gold">
                <g.icon size={26} />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">0{idx + 1}</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-navy">{g.title}</h2>
              <p className="mt-4 text-muted-foreground">{g.desc}</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-navy font-semibold hover:text-gold">
                Request a proposal <ArrowRight size={16} />
              </Link>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
              {g.items.map((it) => (
                <div key={it} className="rounded-xl border border-border bg-card p-6 hover:border-gold hover:shadow-[var(--shadow-elegant)] transition">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold"><Check size={14} /></span>
                    <div>
                      <p className="font-display font-semibold text-navy">{it}</p>
                      <p className="mt-1 text-sm text-muted-foreground">Tailored engagements with measurable outcomes and on-the-job application.</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
