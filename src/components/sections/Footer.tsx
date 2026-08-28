import { useState } from "react";
import type { FormEvent } from "react";
import { Cross, Send, CheckCircle2 } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon } from "../ui/SocialIcons";

const footerLinks = {
  "Quick Links": [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Facilities", href: "#facilities" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "General Medicine", href: "#services" },
    { label: "Cardiology", href: "#services" },
    { label: "Pediatrics", href: "#services" },
    { label: "Diagnostics", href: "#services" },
  ],
  "Patient Resources": [
    { label: "Before Your Visit", href: "#patient-care" },
    { label: "Medical Reports", href: "#patient-care" },
    { label: "Insurance", href: "#patient-care" },
    { label: "FAQs", href: "#patient-care" },
  ],
  Doctors: [
    { label: "Dr. Ananya Mehta", href: "#doctors" },
    { label: "Dr. Rohan Kulkarni", href: "#doctors" },
    { label: "Dr. Priya Shah", href: "#doctors" },
    { label: "View All Doctors", href: "#doctors" },
  ],
};

const socials = [
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: TwitterIcon, label: "Twitter", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-navy pt-20 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-teal-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid gap-12 pb-16 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.7fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-teal-500 to-cyan-400 text-white shadow-md">
                <Cross size={20} strokeWidth={2.5} />
              </span>
              <span>
                <span className="block font-display text-lg font-extrabold tracking-tight">AarogyaNova</span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-300/80">
                  Multispeciality Clinic
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Modern Care. Compassionate Healing. Experienced specialists, modern diagnostics and personalized
              treatment — all under one roof in Mumbai.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-white/80 transition hover:bg-teal-500 hover:text-white"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h3 className="font-display text-sm font-bold text-white">{title}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-white/60 transition hover:text-cyan-300">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 py-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-lg font-bold">Stay Informed</h3>
              <p className="mt-1 text-sm text-white/60">Get health tips and clinic updates in your inbox.</p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                <CheckCircle2 size={18} /> Subscribed! Thank you.
              </div>
            ) : (
              <form onSubmit={onSubscribe} className="flex w-full max-w-sm gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-teal-400"
                />
                <Button type="submit" size="sm" icon={<Send size={14} />} className="shrink-0">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-white/50 sm:flex-row">
          <p>© 2026 AarogyaNova Multispeciality Clinic. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Accessibility
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
