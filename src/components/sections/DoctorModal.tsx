import { Award, Clock, Languages, Stethoscope, CalendarClock } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import type { Doctor } from "../../data/doctors";

export function DoctorModal({ doctor, onClose }: { doctor: Doctor | null; onClose: () => void }) {
  return (
    <Modal open={!!doctor} onClose={onClose} labelledBy="doctor-modal-name">
      {doctor && (
        <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative h-64 w-full overflow-hidden lg:h-full lg:min-h-[520px]">
            <img
              src={doctor.image}
              alt={`Portrait of ${doctor.name}, ${doctor.specialty} specialist`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent lg:hidden" />
          </div>

          <div className="p-6 sm:p-9">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-600">
              {doctor.specialty}
            </span>
            <h3 id="doctor-modal-name" className="mt-3 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {doctor.name}
            </h3>
            <p className="mt-1 text-sm text-charcoal-600">{doctor.qualifications.join(" · ")}</p>

            <p className="mt-5 leading-relaxed text-charcoal-600">{doctor.bio}</p>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-navy-900/60">Areas of Expertise</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {doctor.expertise.map((e) => (
                  <span key={e} className="rounded-full bg-lightblue px-3 py-1 text-xs font-medium text-navy-900">
                    {e}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-navy-900/8 p-3">
                <Award size={16} className="mt-0.5 shrink-0 text-teal-600" />
                <div>
                  <p className="text-xs font-semibold text-navy-900/60">Experience</p>
                  <p className="text-sm font-medium text-navy-900">{doctor.experience}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-900/8 p-3">
                <Languages size={16} className="mt-0.5 shrink-0 text-teal-600" />
                <div>
                  <p className="text-xs font-semibold text-navy-900/60">Languages</p>
                  <p className="text-sm font-medium text-navy-900">{doctor.languages.join(", ")}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-900/8 p-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-teal-600" />
                <div>
                  <p className="text-xs font-semibold text-navy-900/60">Consultation Hours</p>
                  <p className="text-sm font-medium text-navy-900">{doctor.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-navy-900/8 p-3">
                <CalendarClock size={16} className="mt-0.5 shrink-0 text-teal-600" />
                <div>
                  <p className="text-xs font-semibold text-navy-900/60">Next Available Slot</p>
                  <p className="text-sm font-medium text-navy-900">{doctor.nextSlot}</p>
                </div>
              </div>
            </div>

            <Button as="a" href="#appointment" onClick={onClose} size="md" icon={<Stethoscope size={16} />} iconPosition="left" className="mt-8 w-full justify-center sm:w-auto">
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
