import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Calendar, Cross } from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { navLinks } from "../../data/navigation";
import { useScrolled } from "../../hooks/useScrollPosition";
import { cn } from "../../utils/cn";

export function Navbar() {
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
            scrolled ? "glass-dark shadow-premium" : "bg-transparent"
          )}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 focus-visible:outline-offset-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-teal-500 to-cyan-400 text-white shadow-md">
              <Cross size={20} strokeWidth={2.5} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-white">AarogyaNova</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-300/80">
                Multispeciality Clinic
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden xl:flex xl:items-center xl:gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                <Phone size={14} />
              </span>
              +91 98765 43210
            </a>
            <Button as="a" href="#appointment" size="sm" icon={<Calendar size={16} />} iconPosition="left">
              Book Appointment
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 overflow-hidden rounded-2xl glass-dark shadow-premium xl:hidden"
            >
              <div className="flex flex-col gap-1 p-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-2 flex items-center gap-3 border-t border-white/10 pt-4">
                  <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-white/85">
                    <Phone size={14} /> +91 98765 43210
                  </a>
                </div>
                <Button as="a" href="#appointment" className="mt-2 w-full justify-center" onClick={() => setOpen(false)}>
                  Book Appointment
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
