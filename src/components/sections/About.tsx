import { motion } from "framer-motion";
import { CheckCircle2, Award } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

const features = [
  "Patient-first approach",
  "Modern medical infrastructure",
  "Experienced specialists",
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-offwhite py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        {/* Image collage */}
        <Reveal className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="absolute left-0 top-0 h-[62%] w-[68%] overflow-hidden rounded-[28px] border-4 border-white shadow-premium-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=800&q=80"
              alt="Doctor consulting with a patient at AarogyaNova"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="absolute bottom-6 right-0 h-[48%] w-[58%] overflow-hidden rounded-[24px] border-4 border-white shadow-premium-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?auto=format&fit=crop&w=800&q=80"
              alt="Modern clinic interior at AarogyaNova"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute right-2 top-10 h-[36%] w-[38%] overflow-hidden rounded-[20px] border-4 border-white shadow-premium"
          >
            <img
              src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=600&q=80"
              alt="Attentive patient care at AarogyaNova"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-2 flex h-28 w-28 flex-col items-center justify-center rounded-full glass p-3 text-center shadow-premium sm:h-32 sm:w-32"
          >
            <Award size={20} className="text-teal-600" />
            <p className="mt-1 text-[11px] font-bold leading-tight text-navy-900 sm:text-xs">
              15+ Years of Trusted Care
            </p>
          </motion.div>
        </Reveal>

        {/* Content */}
        <div>
          <SectionHeading
            eyebrow="About AarogyaNova"
            title="Healthcare Built Around You."
            description="For over 15 years, AarogyaNova Multispeciality Clinic has combined clinical excellence with genuine compassion — bringing together experienced specialists, modern diagnostics and a patient-first philosophy under one roof in Andheri West, Mumbai."
          />
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-lg text-charcoal-600 leading-relaxed">
              Every consultation, procedure and follow-up is designed around a simple idea: you deserve to be heard,
              understood and cared for as a whole person — not just a diagnosis.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f} delay={0.25 + i * 0.08}>
                <div className="flex h-full items-start gap-2.5 rounded-2xl border border-navy-900/8 bg-white p-4 shadow-sm">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal-500" />
                  <span className="text-sm font-medium text-navy-900">{f}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <Button as="a" href="#services" variant="secondary" size="md" className="mt-9">
              Learn More About Us
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
