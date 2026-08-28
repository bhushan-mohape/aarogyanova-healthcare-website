export interface Testimonial {
  id: string;
  name: string;
  department: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Rahul S.",
    department: "General Medicine",
    quote:
      "Dr. Mehta took the time to understand my concerns and explained everything clearly. The entire experience felt reassuring from start to finish.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    name: "Kavita N.",
    department: "Gynecology",
    quote:
      "From my first consultation to delivery, the team at AarogyaNova made me feel safe and heard. I couldn't have asked for better care.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    name: "Vikram P.",
    department: "Cardiology",
    quote:
      "The diagnostic process was fast and thorough, and Dr. Kulkarni's follow-ups gave me real confidence in managing my heart health long-term.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t4",
    name: "Ayesha K.",
    department: "Pediatrics",
    quote:
      "My son actually looks forward to his checkups now. Dr. Joshi has a wonderful way with children and always takes the time to explain things to us.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t5",
    name: "Sanjay R.",
    department: "Orthopedics",
    quote:
      "After my knee injury, the physiotherapy team designed a recovery plan that actually worked. I'm back to running within three months.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=200&q=80",
  },
];
