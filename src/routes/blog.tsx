import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Search, Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Knowledge Hub — D'Informed Ways Limited" },
      { name: "description", content: "Articles, research insights, case studies and resources from our consultants and researchers." },
      { property: "og:title", content: "Knowledge Hub" },
      { property: "og:description", content: "Insights, research, case studies and resources." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const posts = [
  { cat: "Leadership", date: "May 12, 2026", title: "Building leadership pipelines that outlast tenure", excerpt: "Five operating principles for grooming the next generation of executives without disrupting performance." },
  { cat: "Research", date: "Apr 28, 2026", title: "The 2026 African digital readiness index", excerpt: "Our latest cross-country study on infrastructure, talent and adoption signals shaping the next decade." },
  { cat: "Case Study", date: "Apr 09, 2026", title: "How a logistics group cut overheads by 32%", excerpt: "A walk-through of the diagnostics, redesign and change program that drove the turnaround." },
  { cat: "Industry", date: "Mar 22, 2026", title: "AI in the boardroom: governance for the new era", excerpt: "A practical framework for boards to oversee responsible AI without slowing strategic momentum." },
  { cat: "Training", date: "Mar 05, 2026", title: "Designing learning experiences that stick", excerpt: "What ten years of cohort-based programs taught us about retention, application and measurable change." },
  { cat: "Resources", date: "Feb 14, 2026", title: "Free toolkit: monitoring & evaluation starter pack", excerpt: "Templates, indicators and reporting frameworks you can adapt to any program." },
];

function Blog() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => posts.filter((p) => (p.title + p.excerpt + p.cat).toLowerCase().includes(q.toLowerCase())), [q]);

  return (
    <SiteLayout>
      <PageHero eyebrow="Knowledge Hub" title="Insights, research and ideas from the front lines." subtitle="What our consultants, trainers and researchers are learning — published openly to advance the field." />

      <section className="container-px mx-auto py-14">
        <div className="max-w-xl relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles, research, case studies…"
            className="w-full rounded-full border border-border bg-card pl-11 pr-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </section>

      <section className="container-px mx-auto pb-24 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <article key={p.title} className="group rounded-2xl border border-border bg-card p-7 hover:border-gold hover:-translate-y-1 transition-all duration-300 hover:shadow-[var(--shadow-elegant)]">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-wider text-gold">{p.cat}</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground"><Calendar size={12} /> {p.date}</span>
            </div>
            <h3 className="mt-3 text-xl font-display font-bold text-navy leading-snug">{p.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{p.excerpt}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold">Read article <ArrowRight size={14} /></a>
          </article>
        ))}
        {filtered.length === 0 && <p className="text-muted-foreground">No articles match that search yet.</p>}
      </section>
    </SiteLayout>
  );
}
