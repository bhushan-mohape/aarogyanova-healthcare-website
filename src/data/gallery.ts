export type GalleryCategory = "Clinic" | "Doctors" | "Facilities" | "Patient Care";

export interface GalleryImage {
  id: string;
  category: GalleryCategory;
  image: string;
  caption: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    category: "Clinic",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
    caption: "Reception & main lobby",
  },
  {
    id: "g2",
    category: "Doctors",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80",
    caption: "Specialist consultation",
  },
  {
    id: "g3",
    category: "Facilities",
    image: "https://images.unsplash.com/photo-1516069677018-378515003435?auto=format&fit=crop&w=1000&q=80",
    caption: "Digital imaging suite",
  },
  {
    id: "g4",
    category: "Patient Care",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1000&q=80",
    caption: "Compassionate patient care",
  },
  {
    id: "g5",
    category: "Clinic",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80",
    caption: "Consultation wing",
  },
  {
    id: "g6",
    category: "Doctors",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80",
    caption: "Our care team",
  },
  {
    id: "g7",
    category: "Facilities",
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=1000&q=80",
    caption: "Physiotherapy center",
  },
  {
    id: "g8",
    category: "Patient Care",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=80",
    caption: "Follow-up consultation",
  },
  {
    id: "g9",
    category: "Clinic",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80&sat=-20",
    caption: "Premium waiting lounge",
  },
];

export const galleryCategories: GalleryCategory[] = ["Clinic", "Doctors", "Facilities", "Patient Care"];
