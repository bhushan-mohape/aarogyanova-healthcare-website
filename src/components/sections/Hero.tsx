import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles, Stethoscope, Users } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { StarRating } from "../ui/StarRating";

const trustStats = [
  { value: "25K+", label: "Patients" },
  { value: "20+", label: "Specialists" },
  { value: "15+", label: "Years Experience" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-navy pb-32 pt-32 sm:pb-40 sm:pt-40 lg:pt-44">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full bg-blue-500/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-teal-400/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-15%] left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-400/15 blur-[110px]"
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute right-8 top-24 hidden h-40 w-40 text-white/10 lg:block"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="99" stroke="currentColor" strokeDasharray="4 8" />
      </svg>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* LEFT */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-cyan-300 backdrop-blur"
          >
            <Sparkles size={13} /> TRUSTED HEALTHCARE • SINCE 2011
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Your Health Deserves <span className="text-gradient-hero">Exceptional Care.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
          >
            AarogyaNova brings experienced specialists, modern diagnostics and compassionate healthcare together
            under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button as="a" href="#appointment" size="lg" icon={<ArrowRight size={18} />}>
              Book an Appointment
            </Button>
            <Button as="a" href="#services" variant="outline" size="lg" icon={<Compass size={18} />}>
              Explore Our Care
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <StarRating rating={5} size={16} />
            <span className="text-sm font-semibold text-white">4.9/5</span>
            <span className="text-sm text-white/60">Patient Experience</span>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-8"
          >
            {trustStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold text-white sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-xs text-white/55 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* RIGHT — visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[36px] border border-white/10 shadow-premium-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1000&q=80"
              alt="A physician at AarogyaNova consulting warmly with a patient in a modern clinic room"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-navy-900/10" />
          </motion.div>

          {/* Floating card 1 */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-8 w-56 rounded-2xl glass p-4 shadow-premium sm:-left-10"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-600">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-emerald-500" />
              Available Today
            </div>
            <p className="mt-2 font-display text-sm font-bold text-navy-900">Dr. Ananya Mehta</p>
            <p className="text-xs text-charcoal-600">General Medicine</p>
          </motion.div>

          {/* Floating card 2 */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-4 top-1/3 flex w-40 flex-col items-center rounded-2xl glass p-4 text-center shadow-premium sm:-right-8"
          >
            <p className="font-display text-2xl font-extrabold text-navy-900">98%</p>
            <p className="mt-1 text-[11px] font-medium text-charcoal-600">Patient Satisfaction</p>
          </motion.div>

          {/* Floating card 3 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 left-1/2 flex w-48 -translate-x-1/2 items-center gap-3 rounded-2xl glass p-4 shadow-premium sm:left-4 sm:translate-x-0"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-400 text-white">
              <Stethoscope size={18} />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-navy-900">20+ Specialists</p>
              <p className="flex items-center gap-1 text-[11px] text-charcoal-600">
                <Users size={11} /> Across 12 departments
              </p>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Organic curved transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1" aria-hidden="true">
        <svg viewBox="0 0 1440 120" className="h-24 w-full sm:h-32" preserveAspectRatio="none">
          <path d="M0,64 C320,140 1120,-20 1440,64 L1440,120 L0,120 Z" fill="#F7FAFC" />
        </svg>
      </div>
    </section>
  );
}
