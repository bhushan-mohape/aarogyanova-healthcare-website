import { CalendarCheck, UserSearch, FlaskConical, PhoneCall } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

const actions = [
  { icon: CalendarCheck, title: "Book Appointment", desc: "Schedule your visit", href: "#appointment" },
  { icon: UserSearch, title: "Find a Doctor", desc: "Meet our specialists", href: "#doctors" },
  { icon: FlaskConical, title: "Diagnostic Services", desc: "Reports & testing", href: "#facilities" },
  { icon: PhoneCall, title: "Contact Clinic", desc: "Talk to our care team", href: "#contact" },
];

export function QuickActions() {
  return (
    <div className="relative z-20 -mt-16 sm:-mt-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-3 rounded-[28px] border border-navy-900/6 bg-white p-3 shadow-premium-lg sm:gap-4 sm:p-4 lg:grid-cols-4">
            {actions.map((a) => (
              <a
                key={a.title}
                href={a.href}
                className="group flex flex-col items-start gap-3 rounded-2xl p-4 transition-all duration-300 hover:bg-lightblue sm:p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <a.icon size={20} />
                </span>
                <span>
                  <span className="block font-display text-sm font-bold text-navy-900 sm:text-base">{a.title}</span>
                  <span className="block text-xs text-charcoal-600 sm:text-sm">{a.desc}</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
