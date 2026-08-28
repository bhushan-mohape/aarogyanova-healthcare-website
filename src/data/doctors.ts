export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  qualifications: string[];
  languages: string[];
  availability: string;
  nextSlot: string;
  hours: string;
  bio: string;
  expertise: string[];
  image: string;
}

export const doctors: Doctor[] = [
  {
    id: "ananya-mehta",
    name: "Dr. Ananya Mehta",
    specialty: "General Medicine",
    experience: "15+ Years",
    qualifications: ["MBBS", "MD (General Medicine)"],
    languages: ["English", "Hindi", "Marathi"],
    availability: "Available Today",
    nextSlot: "Today, 4:30 PM",
    hours: "Mon–Sat · 9:00 AM – 5:00 PM",
    bio: "Dr. Ananya Mehta is a dedicated general physician with over 15 years of experience in diagnosing and managing a wide range of acute and chronic conditions. She believes in building long-term relationships with patients through attentive, evidence-based care.",
    expertise: ["Preventive health checkups", "Chronic disease management", "Lifestyle medicine", "Fever & infection care"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rohan-kulkarni",
    name: "Dr. Rohan Kulkarni",
    specialty: "Cardiology",
    experience: "12+ Years",
    qualifications: ["MBBS", "MD", "DM (Cardiology)"],
    languages: ["English", "Hindi", "Marathi"],
    availability: "Available Tomorrow",
    nextSlot: "Tomorrow, 10:00 AM",
    hours: "Tue, Thu, Sat · 10:00 AM – 4:00 PM",
    bio: "Dr. Rohan Kulkarni specializes in interventional cardiology and preventive heart care, having led over 3,000 cardiac consultations. He is passionate about early detection and lifestyle-driven cardiac wellness.",
    expertise: ["Preventive cardiology", "Hypertension management", "Echocardiography", "Post-cardiac rehabilitation"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "priya-shah",
    name: "Dr. Priya Shah",
    specialty: "Gynecology",
    experience: "14+ Years",
    qualifications: ["MBBS", "MS (Obstetrics & Gynecology)"],
    languages: ["English", "Hindi", "Gujarati"],
    availability: "Available Today",
    nextSlot: "Today, 6:00 PM",
    hours: "Mon–Fri · 11:00 AM – 6:00 PM",
    bio: "Dr. Priya Shah brings compassionate, women-centered care across all life stages — from adolescent health to menopause management. She is known for her calm, clear communication with patients and families.",
    expertise: ["Prenatal & postnatal care", "High-risk pregnancy", "PCOS management", "Adolescent gynecology"],
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "arjun-deshmukh",
    name: "Dr. Arjun Deshmukh",
    specialty: "Orthopedics",
    experience: "11+ Years",
    qualifications: ["MBBS", "MS (Orthopedics)"],
    languages: ["English", "Hindi", "Marathi"],
    availability: "Available Today",
    nextSlot: "Today, 2:15 PM",
    hours: "Mon–Sat · 9:00 AM – 3:00 PM",
    bio: "Dr. Arjun Deshmukh treats musculoskeletal conditions ranging from sports injuries to joint degeneration, combining surgical expertise with conservative-first treatment philosophy wherever possible.",
    expertise: ["Joint replacement", "Sports injuries", "Spine care", "Fracture management"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "neha-kapoor",
    name: "Dr. Neha Kapoor",
    specialty: "Dermatology",
    experience: "9+ Years",
    qualifications: ["MBBS", "MD (Dermatology)"],
    languages: ["English", "Hindi", "Punjabi"],
    availability: "Available Wed",
    nextSlot: "Wednesday, 12:30 PM",
    hours: "Mon, Wed, Fri · 12:00 PM – 6:00 PM",
    bio: "Dr. Neha Kapoor focuses on both medical and cosmetic dermatology, helping patients achieve healthy skin through personalized, science-backed treatment plans.",
    expertise: ["Acne & scar treatment", "Skin allergies", "Hair & scalp care", "Cosmetic dermatology"],
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sameer-joshi",
    name: "Dr. Sameer Joshi",
    specialty: "Pediatrics",
    experience: "13+ Years",
    qualifications: ["MBBS", "MD (Pediatrics)"],
    languages: ["English", "Hindi", "Marathi"],
    availability: "Available Today",
    nextSlot: "Today, 5:00 PM",
    hours: "Mon–Sat · 10:00 AM – 5:00 PM",
    bio: "Dr. Sameer Joshi has dedicated his career to child health — from newborn care to adolescent wellness — with a gentle, family-inclusive approach that puts anxious young patients at ease.",
    expertise: ["Newborn & infant care", "Vaccination", "Growth & nutrition", "Childhood illness"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
  },
];
