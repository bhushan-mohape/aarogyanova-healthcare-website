import { useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PhoneCall, Mail, MapPinned, Siren, Send, CheckCircle2 } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

const contactCards = [
  { icon: PhoneCall, title: "Call Us", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: Mail, title: "Email Us", value: "care@aarogyanova.example", href: "mailto:care@aarogyanova.example" },
  { icon: MapPinned, title: "Visit Us", value: "Andheri West, Mumbai", href: "#" },
  { icon: Siren, title: "Emergency Support", value: "+91 98765 00000", href: "tel:+919876500000" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-lightblue py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="We're Here When You Need Us."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <Reveal key={c.title} delay={0.06 * i}>
              <a
                href={c.href}
                className="group flex h-full flex-col items-start gap-3 rounded-2xl bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 transition-transform duration-300 group-hover:scale-110">
                  <c.icon size={20} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-navy-900">{c.title}</p>
                  <p className="mt-0.5 text-xs text-charcoal-600">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-2xl rounded-[28px] bg-white p-7 shadow-premium sm:p-10">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center py-8 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <CheckCircle2 size={28} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">Message sent!</h3>
                <p className="mt-1 text-sm text-charcoal-600">Our care team will get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-5 text-sm font-medium text-teal-600 hover:underline">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={onSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div className="sm:col-span-1">
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-navy-900/70">
                    Name
                  </label>
                  <input
                    id="c-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-navy-900/12 bg-offwhite/60 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-navy-900/70">
                    Phone
                  </label>
                  <input
                    id="c-phone"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-navy-900/12 bg-offwhite/60 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-navy-900/70">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-navy-900/12 bg-offwhite/60 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:bg-white"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-subject" className="mb-1.5 block text-xs font-semibold text-navy-900/70">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-navy-900/12 bg-offwhite/60 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:bg-white"
                    placeholder="How can we help?"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-navy-900/70">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-navy-900/12 bg-offwhite/60 px-4 py-2.5 text-sm outline-none focus:border-teal-500 focus:bg-white"
                    placeholder="Tell us more..."
                  />
                </div>
                <Button type="submit" size="lg" className="justify-center sm:col-span-2" icon={<Send size={16} />} iconPosition="left">
                  Send Message
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </Container>
    </section>
  );
}
