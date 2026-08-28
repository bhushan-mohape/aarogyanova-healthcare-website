import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, CalendarCheck, ArrowUp } from "lucide-react";
import { useScrolled } from "../../hooks/useScrollPosition";

export function FloatingUI() {
  const showBackToTop = useScrolled(480);

  return (
    <>
      {/* Desktop: WhatsApp — bottom right */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-8 right-8 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-premium-lg transition-transform duration-300 hover:scale-110 sm:flex"
      >
        <MessageCircle size={24} />
      </a>

      {/* Desktop: persistent Book Appointment pill */}
      <a
        href="#appointment"
        className="fixed bottom-8 right-24 z-40 hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 px-5 py-3.5 text-sm font-semibold text-white shadow-premium-lg transition-transform duration-300 hover:scale-105 sm:flex"
      >
        <CalendarCheck size={16} />
        Book Appointment
      </a>

      {/* Mobile: sticky bottom action bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-2 border-t border-navy-900/8 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_-10px_rgba(10,31,61,0.25)] backdrop-blur sm:hidden"
        role="group"
        aria-label="Quick contact actions"
      >
        <a
          href="tel:+919876543210"
          aria-label="Call the clinic"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white transition-transform active:scale-95"
        >
          <Phone size={18} />
        </a>
        <a
          href="#appointment"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-sm font-semibold text-white shadow-md transition-transform active:scale-95"
        >
          <CalendarCheck size={16} />
          Book Appointment
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white transition-transform active:scale-95"
        >
          <MessageCircle size={18} />
        </a>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            href="#home"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            aria-label="Back to top"
            className="fixed bottom-24 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy-900 shadow-premium ring-1 ring-navy-900/10 transition-transform duration-300 hover:scale-110 sm:bottom-28 sm:right-8"
          >
            <ArrowUp size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
