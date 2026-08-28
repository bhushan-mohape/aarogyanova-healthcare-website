import { ShieldCheck, HandCoins, Building, Smartphone, CreditCard, Banknote } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const options = [
  { icon: ShieldCheck, title: "Insurance Assistance", desc: "Guidance through claims and paperwork." },
  { icon: HandCoins, title: "Cashless Support", desc: "Coordination with empanelled insurers." },
  { icon: Building, title: "Corporate Health Plans", desc: "Tailored plans for organizations." },
  { icon: Smartphone, title: "UPI & Digital Payments", desc: "Fast, secure digital transactions." },
  { icon: CreditCard, title: "Cards", desc: "All major debit & credit cards accepted." },
  { icon: Banknote, title: "Cash Payments", desc: "Traditional payment, always welcome." },
];

export function Insurance() {
  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Insurance & Payment"
          title="Flexible Options for Every Patient."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((o, i) => (
            <Reveal key={o.title} delay={0.06 * i}>
              <div className="flex items-center gap-4 rounded-2xl border border-navy-900/8 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/25 hover:shadow-premium">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/10 to-teal-500/10 text-teal-600">
                  <o.icon size={22} />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-navy-900">{o.title}</p>
                  <p className="text-sm text-charcoal-600">{o.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-400/25 bg-amber-50 px-5 py-4 text-center text-xs text-amber-800 sm:text-sm">
            Insurance eligibility and cashless availability are subject to individual policy terms. Please contact
            our clinic for confirmation.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
