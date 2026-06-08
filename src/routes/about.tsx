import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Award, Shield, Lightbulb, BadgeCheck, BarChart3, Leaf, HeartHandshake, Linkedin } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — D'Informed Ways Limited" },
      { name: "description", content: "A multidisciplinary consulting and training organization committed to capacity development, innovation and strategic impact across Africa." },
      { property: "og:title", content: "About D'Informed Ways Limited" },
      { property: "og:description", content: "Our mission, vision, values and leadership." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Award, title: "Excellence", d: "We pursue mastery in everything we deliver." },
  { icon: Shield, title: "Integrity", d: "We do the right thing, always." },
  { icon: Lightbulb, title: "Innovation", d: "We design forward-looking solutions." },
  { icon: BadgeCheck, title: "Professionalism", d: "We hold ourselves to the highest standard." },
  { icon: BarChart3, title: "Accountability", d: "We own outcomes from start to finish." },
  { icon: Leaf, title: "Sustainability", d: "We build for the long-term good." },
  { icon: HeartHandshake, title: "Customer Satisfaction", d: "Your success is the measure of ours." },
];

const team = [
  { name: "Dr. Olumide Bankole", role: "Managing Director", img: team1, bio: "20+ years leading capacity development across West Africa.", creds: "PhD, FCIPM" },
  { name: "Mrs. Adaeze Williams", role: "Director, Consultancy", img: team2, bio: "Strategy and transformation specialist for governments and Fortune 500s.", creds: "MBA, PMP" },
  { name: "Prof. Emeka Nwosu", role: "Head of Research", img: team3, bio: "Author of 40+ peer-reviewed studies on policy and innovation.", creds: "PhD, FRSA" },
];

function About() {
  return (
    <SiteLayout>
      <PageHero eyebrow="About Us" title="A knowledge-based organization shaping Africa's future." subtitle="We empower people, institutions and communities through training, consultancy, research and technology — anchored by integrity and excellence." />

      {/* Profile */}
      <section className="container-px mx-auto py-20 md:py-28 grid lg:grid-cols-3 gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Company Profile</p>
          <h2 className="mt-2 text-3xl font-bold text-navy">Who we are</h2>
        </div>
        <div className="lg:col-span-2 prose-lg text-muted-foreground leading-relaxed space-y-4">
          <p>D'Informed Ways Limited is a multidisciplinary consulting and training organization committed to empowering individuals, institutions, businesses, government agencies, and communities through knowledge, innovation, skills development, and strategic solutions.</p>
          <p>We blend rigorous research, industry expertise and modern technology to deliver capacity-building programs and advisory services that produce measurable, lasting outcomes.</p>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-px mx-auto grid md:grid-cols-2 gap-6">
          {[
            { t: "Mission", d: "To empower people and organizations through innovative training, consultancy, research, and technology-driven solutions that foster sustainable growth and excellence." },
            { t: "Vision", d: "To become a leading African knowledge-based organization recognized for transforming lives, organizations, and communities through capacity development and strategic innovation." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl bg-card p-10 border border-border shadow-[var(--shadow-elegant)]">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our {c.t}</p>
              <p className="mt-4 text-xl md:text-2xl font-display text-navy leading-snug">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-px mx-auto py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Core Values</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-navy">The principles that guide us</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-border p-6 hover:border-gold transition">
              <v.icon className="text-gold" size={28} />
              <p className="mt-4 font-display font-semibold text-navy">{v.title}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-px mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Leadership</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-navy">Meet the team driving the work</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {team.map((m) => (
              <article key={m.name} className="bg-card rounded-2xl overflow-hidden border border-border group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={m.img} alt={m.name} loading="lazy" width={768} height={896} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="p-6">
                  <p className="font-display font-bold text-navy text-lg">{m.name}</p>
                  <p className="text-sm text-gold font-semibold">{m.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{m.creds}</span>
                    <a href="#" aria-label="LinkedIn" className="text-navy hover:text-gold"><Linkedin size={18} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Org Structure */}
      <section className="container-px mx-auto py-20 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold text-center">Organizational Structure</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-navy text-center">How we are organized</h2>
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            <div className="px-8 py-4 rounded-lg bg-navy text-navy-foreground font-semibold">Board of Directors</div>
            <div className="h-8 w-px bg-border" />
            <div className="px-8 py-4 rounded-lg bg-gold text-gold-foreground font-semibold">Managing Director</div>
            <div className="h-8 w-px bg-border" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {["Training & Academy", "Consultancy", "Research", "Technology"].map((d) => (
                <div key={d} className="rounded-lg border border-border bg-card px-4 py-5 text-center text-sm font-semibold text-navy">{d}</div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 text-center">
          <Link to="/contact" className="inline-flex items-center rounded-md bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground hover:brightness-110">Work with us</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
