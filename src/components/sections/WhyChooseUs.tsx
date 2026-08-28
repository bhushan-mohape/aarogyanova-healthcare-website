import { motion } from "framer-motion";
import {
  HeartPulse,
  Award,
  Building2,
  Users2,
  MessageCircleHeart,
  CalendarClock,
  Network,
} from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const benefits = [
  { icon: Award, title: "Experienced Specialists", pos: "lg:col-start-1 lg:row-start-1" },
  { icon: Building2, title: "Modern Infrastructure", pos: "lg:col-start-3 lg:row-start-1" },
  { icon: Users2, title: "Patient-Centered Care", pos: "lg:col-start-1 lg:row-start-2" },
  { icon: MessageCircleHeart, title: "Transparent Communication", pos: "lg:col-start-3 lg:row-start-2" },
  { icon: CalendarClock, title: "Easy Appointments", pos: "lg:col-start-1 lg:row-start-3" },
  { icon: Network, title: "Integrated Healthcare", pos: "lg:col-start-3 lg:row-start-3" },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-lightblue py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Why AarogyaNova"
          title="A Standard of Care You Can Trust."
          align="center"
          className="mx-auto"
        />

        <div className="relative mt-16 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-3 lg:gap-6 lg:[min-height:560px] lg:items-center">
          {/* Center icon */}
          <div className="order-first flex justify-center lg:absolute lg:inset-0 lg:order-none lg:z-10 lg:flex lg:items-center lg:justify-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 via-blue-600 to-teal-500 text-white shadow-glow-teal sm:h-44 sm:w-44"
            >
              <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/25" />
              <HeartPulse size={44} />
            </motion.div>
          </div>

          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={0.08 * i} className={b.pos}>
              <div className="group flex items-center gap-4 rounded-2xl border border-navy-900/8 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 transition-transform duration-300 group-hover:scale-110">
                  <b.icon size={20} />
                </span>
                <span className="font-display text-sm font-bold text-navy-900 sm:text-base">{b.title}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
