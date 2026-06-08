import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import trainingImg from "@/assets/training.jpg";
import heroImg from "@/assets/hero.jpg";
import patternImg from "@/assets/pattern.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Portfolio — D'Informed Ways Limited" },
      { name: "description", content: "A portfolio of completed consultancy, training and research engagements with measurable outcomes." },
      { property: "og:title", content: "Projects & Portfolio" },
      { property: "og:description", content: "Selected work across consultancy, training and research." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

const projects = [
  { img: heroImg, title: "Executive Leadership Pipeline — Pan-African Bank", category: "Training", outcome: "+38% promotion readiness across 240 leaders", client: "Financial Services" },
  { img: trainingImg, title: "National Digital Skills Initiative", category: "Capacity Building", outcome: "8,400 youth trained across 12 states", client: "Public Sector" },
  { img: patternImg, title: "Strategy Refresh & Operating Model", category: "Consultancy", outcome: "Operational efficiency up 32% in 12 months", client: "Logistics Group" },
  { img: heroImg, title: "Market Feasibility — Renewable Energy", category: "Research", outcome: "Informed a $40M investment decision", client: "Energy" },
  { img: trainingImg, title: "Learning Management System Rollout", category: "Technology", outcome: "Live LMS for 5,000+ employees", client: "Manufacturing" },
  { img: patternImg, title: "Monitoring & Evaluation Framework", category: "Project Mgmt", outcome: "Enabled donor reporting across 6 regions", client: "Development" },
];

function Projects() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Projects & Portfolio" title="Selected work that shaped people, organizations and policy." subtitle="A snapshot of engagements delivered for corporates, governments and development partners." />

      <section className="container-px mx-auto py-16 md:py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-[var(--shadow-elegant)] transition">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" width={1400} height={900} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold">{p.category}</span>
              <h3 className="mt-2 font-display font-bold text-navy text-lg leading-snug">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">Client sector: {p.client}</p>
              <p className="mt-3 text-sm font-semibold text-navy">Impact: {p.outcome}</p>
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
