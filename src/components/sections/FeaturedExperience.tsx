import { HeartHandshake, ScanEye, LifeBuoy } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const panels = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Personalized Care",
    description: "Healthcare designed around your individual needs, history and goals.",
  },
  {
    number: "02",
    icon: ScanEye,
    title: "Advanced Diagnostics",
    description: "Modern diagnostic technology and reliable, fast reporting.",
  },
  {
    number: "03",
    icon: LifeBuoy,
    title: "Continuous Support",
    description: "Follow-up care and guidance throughout your healthcare journey.",
  },
];

export function FeaturedExperience() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[140px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="The AarogyaNova Experience"
          title="Care That Goes Beyond Consultation."
          align="center"
          dark
          className="mx-auto"
        />

        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          {/* connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-14 hidden h-px lg:block" aria-hidden="true">
            <svg width="100%" height="2" preserveAspectRatio="none">
              <line x1="0" y1="1" x2="100%" y2="1" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="2 8" />
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#67e8da" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#67e8da" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#67e8da" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {panels.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.15}>
              <div className="group relative rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-all duration-400 hover:-translate-y-2 hover:border-cyan-300/30 hover:bg-white/[0.07]">
                <span className="font-display text-6xl font-extrabold text-white/10 transition-colors duration-400 group-hover:text-white/15">
                  {p.number}
                </span>
                <span className="relative -mt-8 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 text-white shadow-glow-teal">
                  <p.icon size={24} />
                </span>
                <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
