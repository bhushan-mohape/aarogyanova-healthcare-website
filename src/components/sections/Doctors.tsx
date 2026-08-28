import { useState } from "react";
import { Award, Clock, ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { doctors, type Doctor } from "../../data/doctors";
import { DoctorModal } from "./DoctorModal";

export function Doctors() {
  const [active, setActive] = useState<Doctor | null>(null);

  return (
    <section id="doctors" className="bg-offwhite py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Specialists"
          title="Meet Your Care Team."
          description="Experienced, board-certified specialists dedicated to listening first and treating thoroughly."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {doctors.map((doc, i) => (
            <Reveal key={doc.id} delay={0.05 * i} className="w-[280px] shrink-0 sm:w-auto">
              <button
                onClick={() => setActive(doc)}
                className="group block w-full overflow-hidden rounded-[26px] border border-navy-900/8 bg-white text-left shadow-sm transition-all duration-400 hover:-translate-y-2 hover:shadow-premium"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={doc.image}
                    alt={`Portrait of ${doc.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/0 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-teal-700 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {doc.availability}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-lg font-bold text-white">{doc.name}</p>
                    <p className="text-sm text-cyan-200">{doc.specialty}</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-charcoal-600">
                    <span className="flex items-center gap-1.5">
                      <Award size={14} className="text-teal-600" /> {doc.experience}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} className="text-teal-600" /> {doc.nextSlot}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-navy-900/8 pt-4">
                    <span className="text-sm font-semibold text-navy-900">View Profile</span>
                    <ArrowRight size={16} className="text-teal-600 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10 text-center">
          <Button as="a" href="#appointment" variant="secondary">
            Book with Any Specialist
          </Button>
        </Reveal>
      </Container>

      <DoctorModal doctor={active} onClose={() => setActive(null)} />
    </section>
  );
}
