import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { StarRating } from "../ui/StarRating";
import { testimonials } from "../../data/testimonials";
import { cn } from "../../utils/cn";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = testimonials[index];

  const go = (next: number) => {
    setDirection(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-navy py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Care That Speaks for Itself."
          align="center"
          dark
          className="mx-auto"
        />

        <Reveal delay={0.15} className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="mx-auto text-teal-400/40" size={56} />

          <div className="relative mt-4 min-h-[240px] sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <blockquote>
                  <p className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                    "{current.quote}"
                  </p>
                </blockquote>
                <figcaption className="mt-7 flex flex-col items-center gap-2">
                  <img
                    src={current.avatar}
                    alt=""
                    className="h-14 w-14 rounded-full border-2 border-white/20 object-cover"
                    loading="lazy"
                  />
                  <span className="font-display text-sm font-bold text-white">— {current.name}</span>
                  <span className="text-xs text-cyan-300/80">{current.department}</span>
                  <StarRating rating={current.rating} size={14} />
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial pagination">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show testimonial from ${t.name}`}
                  onClick={() => go(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index ? "w-7 bg-teal-400" : "w-2 bg-white/25 hover:bg-white/40"
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
