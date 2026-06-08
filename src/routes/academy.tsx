import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Clock, Tag, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Training Academy — D'Informed Ways Limited" },
      { name: "description", content: "Professional courses in leadership, project management, digital skills, research methods and more." },
      { property: "og:title", content: "Training Academy" },
      { property: "og:description", content: "Explore upcoming and featured programs at the D'Informed Ways Academy." },
      { property: "og:url", content: "/academy" },
    ],
    links: [{ rel: "canonical", href: "/academy" }],
  }),
  component: Academy,
});

const courses = [
  { title: "Strategic Leadership Development", cat: "Leadership", dur: "6 weeks", fee: "₦450,000" },
  { title: "Project Management Professional (PMP) Prep", cat: "Project Management", dur: "8 weeks", fee: "₦520,000" },
  { title: "Entrepreneurship & Venture Building", cat: "Entrepreneurship", dur: "5 weeks", fee: "₦380,000" },
  { title: "Digital Skills for the Modern Workforce", cat: "Digital Skills", dur: "4 weeks", fee: "₦240,000" },
  { title: "Applied Research Methods", cat: "Research Methods", dur: "6 weeks", fee: "₦310,000" },
  { title: "Business Analytics with Python", cat: "Business Analytics", dur: "8 weeks", fee: "₦560,000" },
  { title: "Maritime Studies & Logistics", cat: "Maritime Studies", dur: "10 weeks", fee: "₦680,000" },
  { title: "Academic Writing & Publication", cat: "Academic Writing", dur: "4 weeks", fee: "₦220,000" },
];

const categories = ["All", ...Array.from(new Set(courses.map((c) => c.cat)))];

function Academy() {
  const [cat, setCat] = useState("All");
  const list = useMemo(() => (cat === "All" ? courses : courses.filter((c) => c.cat === cat)), [cat]);

  return (
    <SiteLayout>
      <PageHero eyebrow="Training Academy" title="Programs designed for the practitioners shaping tomorrow." subtitle="Cohort-based, instructor-led learning with practical projects, mentorship and globally recognized certification." />

      <section className="container-px mx-auto py-16 md:py-20">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition ${cat === c ? "bg-navy text-navy-foreground border-navy" : "border-border text-foreground/80 hover:border-gold"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((c) => (
            <article key={c.title} className="group rounded-2xl border border-border bg-card p-7 flex flex-col hover:border-gold hover:-translate-y-1 transition-all duration-300 hover:shadow-[var(--shadow-elegant)]">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold"><Tag size={12} /> {c.cat}</span>
              <h3 className="mt-3 text-xl font-display font-bold text-navy">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">A high-impact program combining live workshops, capstone projects and one-on-one coaching from senior practitioners.</p>
              <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {c.dur}</span>
                <span className="font-semibold text-navy">{c.fee}</span>
              </div>
              <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-gold hover:text-gold-foreground transition">
                Register Now <ArrowRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
