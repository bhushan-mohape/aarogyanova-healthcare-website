import { useState } from "react";
import { Expand } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Lightbox } from "../ui/Lightbox";
import { facilities } from "../../data/facilities";

const spanClass: Record<string, string> = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
  normal: "",
};

export function Facilities() {
  const [index, setIndex] = useState<number | null>(null);
  const images = facilities.map((f) => ({ src: f.image, alt: f.name, caption: f.description }));

  return (
    <section id="facilities" className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Facilities"
          title="Designed for Comfort. Equipped for Care."
          description="Every space at AarogyaNova is designed to feel calm, modern and welcoming — for patients and families alike."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-3">
          {facilities.map((f, i) => (
            <Reveal key={f.id} delay={0.04 * i} className={spanClass[f.span ?? "normal"]}>
              <button
                onClick={() => setIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-[22px] text-left shadow-sm"
              >
                <img
                  src={f.image}
                  alt={f.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={15} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-base font-bold text-white">{f.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-white/70">{f.description}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </section>
  );
}
