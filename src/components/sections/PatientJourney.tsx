import { CalendarCheck, Stethoscope, ScanLine, Pill, Smile } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const steps = [
  { number: "01", label: "Book", icon: CalendarCheck, desc: "Schedule online, by phone or WhatsApp." },
  { number: "02", label: "Consult", icon: Stethoscope, desc: "Meet your specialist for a thorough evaluation." },
  { number: "03", label: "Diagnose", icon: ScanLine, desc: "In-house diagnostics for fast, accurate answers." },
  { number: "04", label: "Treat", icon: Pill, desc: "A personalized treatment plan built around you." },
  { number: "05", label: "Recover", icon: Smile, desc: "Ongoing follow-up until you're fully well." },
];

export function PatientJourney() {
  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Your Patient Journey, Simplified."
          align="center"
          className="mx-auto"
        />

        <div className="relative mt-16">
          <div
            className="absolute left-6 top-6 bottom-6 w-px bg-navy-900/10 lg:left-0 lg:right-0 lg:top-8 lg:h-px lg:w-auto lg:bottom-auto"
            aria-hidden="true"
          />
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.12} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center lg:gap-0">
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-600 shadow-premium ring-4 ring-offwhite lg:mb-5">
                  <step.icon size={24} />
                </span>
                <div>
                  <span className="text-xs font-bold tracking-widest text-teal-600/70">{step.number}</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy-900">{step.label}</h3>
                  <p className="mt-1.5 max-w-[180px] text-sm text-charcoal-600 lg:mx-auto">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
