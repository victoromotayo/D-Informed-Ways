import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Calendar, MapPin, Clock } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — D'Informed Ways Limited" },
      { name: "description", content: "Conferences, workshops, webinars and seminars hosted by D'Informed Ways." },
      { property: "og:title", content: "Events" },
      { property: "og:description", content: "Register for upcoming conferences, workshops and webinars." },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: Events,
});

const events = [
  { type: "Conference", title: "Africa Capacity & Leadership Summit 2026", date: "Aug 14–16, 2026", time: "9:00 AM", loc: "Lagos, Nigeria" },
  { type: "Workshop", title: "AI for Public Sector Leaders", date: "Jul 09, 2026", time: "10:00 AM", loc: "Abuja, Nigeria" },
  { type: "Webinar", title: "Designing Monitoring & Evaluation Frameworks", date: "Jun 25, 2026", time: "2:00 PM WAT", loc: "Online" },
  { type: "Seminar", title: "Strategic Planning for Mid-Cap Enterprises", date: "Jun 11, 2026", time: "11:00 AM", loc: "Port Harcourt" },
];

function Events() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Events" title="Where ideas, leaders and communities meet." subtitle="Join our upcoming gatherings — in person and online — and learn alongside Africa's most engaged practitioners." />

      <section className="container-px mx-auto py-16 md:py-20 grid md:grid-cols-2 gap-6">
        {events.map((e) => (
          <article key={e.title} className="rounded-2xl border border-border bg-card p-7 hover:border-gold hover:shadow-[var(--shadow-elegant)] transition">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">{e.type}</span>
            <h3 className="mt-2 text-2xl font-display font-bold text-navy leading-snug">{e.title}</h3>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="inline-flex items-center gap-2"><Calendar size={14} className="text-gold" /> {e.date}</li>
              <li className="inline-flex items-center gap-2"><Clock size={14} className="text-gold" /> {e.time}</li>
              <li className="inline-flex items-center gap-2"><MapPin size={14} className="text-gold" /> {e.loc}</li>
            </ul>
            <button className="mt-6 inline-flex items-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-gold hover:text-gold-foreground transition">Register online</button>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
