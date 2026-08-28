import { MapPin, Phone, Mail, Clock, Navigation, PhoneCall, MessageCircle } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

export function Location() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/8 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-teal-600">
            Find Us
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
            Visit AarogyaNova Multispeciality Clinic.
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-teal-600">
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-display font-bold text-navy-900">AarogyaNova Multispeciality Clinic</p>
                <p className="text-sm leading-relaxed text-charcoal-600">
                  Level 2, Nova Healthcare Plaza
                  <br />
                  Andheri West, Mumbai
                  <br />
                  Maharashtra 400058
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-teal-600">
                <Phone size={20} />
              </span>
              <div>
                <p className="font-display font-bold text-navy-900">Phone</p>
                <a href="tel:+919876543210" className="text-sm text-charcoal-600 hover:text-teal-600">
                  +91 98765 43210
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-teal-600">
                <Mail size={20} />
              </span>
              <div>
                <p className="font-display font-bold text-navy-900">Email</p>
                <a href="mailto:care@aarogyanova.example" className="text-sm text-charcoal-600 hover:text-teal-600">
                  care@aarogyanova.example
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue text-teal-600">
                <Clock size={20} />
              </span>
              <div>
                <p className="font-display font-bold text-navy-900">Working Hours</p>
                <p className="text-sm text-charcoal-600">Monday – Saturday, 8:00 AM – 8:00 PM</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-gradient-navy shadow-premium-lg sm:aspect-[4/4]">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/20 blur-[90px]"
              aria-hidden="true"
            />
            {/* decorative "map" lines */}
            <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden="true">
              <path d="M0,80 C150,40 250,160 400,110 S 550,60 700,140" stroke="white" strokeWidth="1.5" fill="none" />
              <path d="M0,220 C120,260 260,190 400,240 S 600,300 760,230" stroke="white" strokeWidth="1.5" fill="none" />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex flex-col items-center">
                <span className="absolute h-20 w-20 animate-pulse-soft rounded-full bg-teal-400/25" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-300 text-navy-900 shadow-glow-teal">
                  <MapPin size={26} />
                </span>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:flex-row sm:p-8">
              <Button as="a" href="https://maps.google.com" target="_blank" rel="noopener noreferrer" size="sm" icon={<Navigation size={15} />} iconPosition="left" className="flex-1 justify-center">
                Get Directions
              </Button>
              <Button as="a" href="tel:+919876543210" variant="outline" size="sm" icon={<PhoneCall size={15} />} iconPosition="left" className="flex-1 justify-center">
                Call Clinic
              </Button>
              <Button as="a" href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" variant="outline" size="sm" icon={<MessageCircle size={15} />} iconPosition="left" className="flex-1 justify-center">
                WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
