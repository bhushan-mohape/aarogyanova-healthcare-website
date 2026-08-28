import { Container } from "../ui/Container";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";

const stats = [
  { target: 25, suffix: "K+", label: "Patients" },
  { target: 20, suffix: "+", label: "Specialists" },
  { target: 12, suffix: "", label: "Departments" },
  { target: 15, suffix: "+", label: "Years" },
  { target: 98, suffix: "%", label: "Satisfaction" },
];

export function Statistics() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy-teal py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[150px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <Counter
                target={s.target}
                suffix={s.suffix}
                className="font-display text-5xl font-extrabold text-white sm:text-6xl lg:text-7xl"
              />
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-cyan-200/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
