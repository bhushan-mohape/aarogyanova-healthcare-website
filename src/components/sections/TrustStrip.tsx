import { Container } from "../ui/Container";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";

const stats = [
  { target: 25000, suffix: "+", label: "Patients Served" },
  { target: 20, suffix: "+", label: "Specialists" },
  { target: 12, suffix: "", label: "Departments" },
  { target: 15, suffix: "+", label: "Years Experience" },
  { target: 98, suffix: "%", label: "Patient Satisfaction" },
];

export function TrustStrip() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-label="Clinic statistics">
      <Container>
        <div className="grid grid-cols-2 gap-8 border-y border-navy-900/8 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="text-center">
              <Counter
                target={s.target}
                suffix={s.suffix}
                className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl"
              />
              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-charcoal-600 sm:text-sm">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
