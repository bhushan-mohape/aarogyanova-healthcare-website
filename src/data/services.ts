import type { LucideIcon } from "lucide-react";
import {
  Stethoscope,
  HeartPulse,
  Baby,
  Flower2,
  Sparkles,
  Bone,
  Ear,
  Activity,
  ShieldCheck,
  ScanLine,
} from "lucide-react";

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  image: string;
  featured?: boolean;
}

export const services: Service[] = [
  {
    id: "general-medicine",
    name: "General Medicine",
    description:
      "Comprehensive primary care for everyday illness, chronic conditions and preventive wellness — your first point of contact for better health.",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Advanced heart care from screening to long-term cardiac management.",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Gentle, attentive care for infants, children and adolescents.",
    icon: Baby,
    image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "gynecology",
    name: "Gynecology",
    description: "Women's health across every life stage, delivered with dignity.",
    icon: Flower2,
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    description: "Medical and cosmetic skin care backed by clinical expertise.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    description: "Bone, joint and muscle care from injury to full recovery.",
    icon: Bone,
    image: "https://images.unsplash.com/photo-1580281657702-257584239a55?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ent",
    name: "ENT",
    description: "Specialized ear, nose and throat diagnosis and treatment.",
    icon: Ear,
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    description: "Personalized rehabilitation programs to restore movement.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "preventive",
    name: "Preventive Healthcare",
    description: "Full-body checkups and screening tailored to your risk profile.",
    icon: ShieldCheck,
    image: "https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    description: "In-house lab, imaging and digital reporting for fast, accurate results.",
    icon: ScanLine,
    image: "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=800&q=80",
  },
];
