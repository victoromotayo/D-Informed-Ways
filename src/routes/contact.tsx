import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { MapPin, Phone, Mail, Clock, Linkedin, Facebook, Twitter, Instagram, Youtube, Send } from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — D'Informed Ways Limited" },
      { name: "description", content: "Get in touch with our consultants. Office addresses, phone, email and contact form." },
      { property: "og:title", content: "Contact Us" },
      { property: "og:description", content: "We respond to every enquiry within 48 hours." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  organization: z.string().trim().max(150).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const flat: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (flat[i.path[0] as string] = i.message));
      setErrors(flat);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("sent");
    e.currentTarget.reset();
  };

  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Let's start a conversation." subtitle="Tell us about your goals. A senior consultant will respond within 48 hours with next steps." />

      <section className="container-px mx-auto py-16 md:py-20 grid lg:grid-cols-5 gap-10">
        {/* Info */}
        <aside className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-navy text-navy-foreground p-8">
            <h2 className="font-display text-xl font-bold">Reach our team</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="text-gold shrink-0" size={18} /> NDU, Ammasoma, Bayelsa State.</li>
              <li className="flex gap-3"><Phone className="text-gold shrink-0" size={18} /> +234 (0) 802 302 1041</li>
              <li className="flex gap-3"><Mail className="text-gold shrink-0" size={18} />  dinformedways@gmail.com</li>
              <li className="flex gap-3"><Clock className="text-gold shrink-0" size={18} /> Mon–Fri · 8:00 AM – 6:00 PM WAT</li>
            </ul>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Facebook, Twitter, Instagram, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="Social" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy-foreground/20 hover:bg-gold hover:text-gold-foreground hover:border-gold transition"><I size={15} /></a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border aspect-[5/4]">
            <iframe
              title="Office location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=3.4%2C6.42%2C3.45%2C6.46&layer=mapnik"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </aside>

        {/* Form */}
        <form onSubmit={onSubmit} noValidate className="lg:col-span-3 rounded-2xl border border-border bg-card p-8 md:p-10 shadow-[var(--shadow-elegant)]">
          <h2 className="font-display text-2xl font-bold text-navy">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We treat every enquiry with care and confidentiality.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field name="name" label="Name *" error={errors.name} />
            <Field name="organization" label="Organization" />
            <Field name="email" label="Email *" type="email" error={errors.email} />
            <Field name="phone" label="Phone" />
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-navy">Message *</label>
            <textarea name="message" rows={6} className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>

          <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)] hover:brightness-105">
            Send message <Send size={14} />
          </button>

          {status === "sent" && <p className="mt-4 text-sm font-semibold text-navy">Thank you — your message has been received. We'll be in touch shortly.</p>}
        </form>
      </section>
    </SiteLayout>
  );
}

function Field({ name, label, type = "text", error }: { name: string; label: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-navy">{label}</label>
      <input name={name} type={type} className="mt-1.5 w-full rounded-md border border-input bg-background p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
