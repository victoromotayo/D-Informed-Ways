import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { MapPin, Briefcase, GraduationCap, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — D'Informed Ways Limited" },
      { name: "description", content: "Join a team of consultants, trainers and researchers building Africa's knowledge economy." },
      { property: "og:title", content: "Careers" },
      { property: "og:description", content: "Open roles, internships and volunteer opportunities." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

const jobs = [
  { type: "Full-time", title: "Senior Consultant, Strategy", loc: "Lagos, Nigeria", icon: Briefcase },
  { type: "Full-time", title: "Research Manager", loc: "Abuja, Nigeria", icon: Briefcase },
  { type: "Internship", title: "Learning Design Intern", loc: "Remote", icon: GraduationCap },
  { type: "Volunteer", title: "Community Trainer", loc: "Various", icon: HeartHandshake },
];

function Careers() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Careers" title="Build a career with purpose, alongside Africa's best minds." subtitle="We're growing — explore open roles, internships and ways to volunteer your expertise for impact." />

      <section className="container-px mx-auto py-16 md:py-20 grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {jobs.map((j) => (
            <div key={j.title} className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-6 hover:border-gold transition">
              <div className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-navy text-gold inline-flex items-center justify-center shrink-0"><j.icon size={20} /></div>
                <div>
                  <p className="font-display font-semibold text-navy">{j.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground inline-flex items-center gap-3"><span>{j.type}</span> · <span className="inline-flex items-center gap-1"><MapPin size={12} /> {j.loc}</span></p>
                </div>
              </div>
              <button className="text-sm font-semibold text-navy hover:text-gold whitespace-nowrap">Apply →</button>
            </div>
          ))}
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-elegant)]">
          <h2 className="text-2xl font-display font-bold text-navy">Submit your application</h2>
          <p className="mt-1 text-sm text-muted-foreground">Tell us about you. We'll be in touch within two weeks.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field label="Full name" />
            <Field label="Email" type="email" />
            <Field label="Phone" />
            <Field label="Role of interest" />
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-navy">Cover note</label>
            <textarea rows={5} className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <button className="mt-6 inline-flex items-center rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)]">Send application</button>
        </form>
      </section>
    </SiteLayout>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-navy">{label}</label>
      <input type={type} className="mt-1.5 w-full rounded-md border border-input bg-background p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
    </div>
  );
}
