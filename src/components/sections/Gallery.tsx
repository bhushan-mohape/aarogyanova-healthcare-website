import { useMemo, useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Lightbox } from "../ui/Lightbox";
import { galleryImages, galleryCategories, type GalleryCategory } from "../../data/gallery";
import { cn } from "../../utils/cn";

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter)),
    [filter]
  );
  const lightboxImages = filtered.map((g) => ({ src: g.image, alt: g.caption, caption: g.caption }));

  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Clinic Gallery"
          title="A Closer Look Inside AarogyaNova."
          align="center"
          className="mx-auto"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {(["All", ...galleryCategories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                filter === cat ? "bg-navy-900 text-white" : "bg-white text-navy-900/70 hover:bg-lightblue"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {filtered.map((img, i) => (
            <Reveal key={img.id} delay={0.03 * i} className="break-inside-avoid">
              <button
                onClick={() => setIndex(i)}
                className="group block w-full overflow-hidden rounded-2xl"
                aria-label={`Open image: ${img.caption}`}
              >
                <img
                  src={img.image}
                  alt={img.caption}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <Lightbox images={lightboxImages} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </section>
  );
}
