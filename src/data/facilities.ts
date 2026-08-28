export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  span?: "wide" | "tall" | "normal";
}

export const facilities: Facility[] = [
  {
    id: "consultation-rooms",
    name: "Modern Consultation Rooms",
    description: "Calm, private spaces designed for unhurried conversations with your doctor.",
    image: "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?auto=format&fit=crop&w=1200&q=80",
    span: "wide",
  },
  {
    id: "diagnostic-lab",
    name: "Diagnostic Laboratory",
    description: "Full-service pathology lab with rapid, accurate reporting.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "digital-xray",
    name: "Digital X-Ray",
    description: "High-resolution digital imaging for precise diagnosis.",
    image: "https://images.unsplash.com/photo-1516069677018-378515003435?auto=format&fit=crop&w=800&q=80",
    span: "tall",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    description: "In-house pharmacy stocked with genuine, prescribed medication.",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "physiotherapy-center",
    name: "Physiotherapy Center",
    description: "Dedicated rehabilitation space with modern equipment.",
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "waiting-lounge",
    name: "Premium Waiting Lounge",
    description: "Comfortable, thoughtfully designed lounges for patients and families.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    span: "wide",
  },
  {
    id: "private-rooms",
    name: "Private Consultation Rooms",
    description: "Additional privacy for sensitive consultations and procedures.",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "accessible-facilities",
    name: "Accessible Facilities",
    description: "Ramps, wide corridors and dedicated support for accessible visits.",
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=800&q=80",
  },
];
