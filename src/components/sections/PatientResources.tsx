import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { cn } from "../../utils/cn";

const tabs = [
  {
    id: "before",
    label: "Before Your Visit",
    points: [
      "Book your appointment online, by phone or WhatsApp.",
      "Carry a valid photo ID and any previous medical records.",
      "List current medications and known allergies.",
      "Arrive 15 minutes early for registration.",
    ],
  },
  {
    id: "during",
    label: "During Your Visit",
    points: [
      "Check in at reception and complete a brief intake form.",
      "Consult your specialist in a private, unhurried room.",
      "Ask questions freely — our doctors welcome them.",
      "Receive a clear summary of next steps before you leave.",
    ],
  },
  {
    id: "after",
    label: "After Your Visit",
    points: [
      "Follow-up reminders sent via SMS and email.",
      "Prescriptions available at our in-house pharmacy.",
      "Book follow-up consultations directly online.",
      "Reach our care team anytime with questions.",
    ],
  },
  {
    id: "reports",
    label: "Medical Reports",
    points: [
      "Most diagnostic reports are ready within 24 hours.",
      "Access reports securely through our patient portal.",
      "Reports can be emailed directly on request.",
      "Physical copies available at the diagnostic desk.",
    ],
  },
  {
    id: "insurance",
    label: "Insurance",
    points: [
      "We assist with claim documentation and coordination.",
      "Cashless support available with empanelled insurers.",
      "Corporate health plan enrollment support available.",
      "Confirm eligibility with our billing desk before your visit.",
    ],
  },
];

export function PatientResources() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="patient-care" className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Patient Resources"
          title="Everything You Need, In One Place."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12">
          <div role="tablist" aria-label="Patient resources" className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active === tab.id}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-5",
                  active === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-md"
                    : "bg-lightblue text-navy-900/70 hover:bg-lightblue/70"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Reveal className="mt-10 rounded-[28px] border border-navy-900/8 bg-lightblue/40 p-7 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                id={`panel-${active}`}
                role="tabpanel"
                aria-labelledby={`tab-${active}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {current.points.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-teal-500" />
                    <span className="text-sm text-navy-900/85">{point}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
