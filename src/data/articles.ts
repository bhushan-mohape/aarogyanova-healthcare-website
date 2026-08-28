export interface Article {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: string;
  image: string;
}

export const articles: Article[] = [
  {
    id: "a1",
    title: "7 Signs You Shouldn't Ignore",
    description:
      "From persistent fatigue to unexplained weight changes, learn which everyday symptoms deserve a doctor's attention.",
    category: "General Health",
    date: "Aug 12, 2026",
    readingTime: "5 min read",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a2",
    title: "Why Preventive Health Checkups Matter",
    description:
      "Regular screenings can catch issues years before symptoms appear. Here's what to include in your annual checkup.",
    category: "Preventive Care",
    date: "Jul 28, 2026",
    readingTime: "4 min read",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a3",
    title: "Everyday Habits for Better Heart Health",
    description:
      "Simple, sustainable lifestyle changes recommended by our cardiology team to protect your heart long-term.",
    category: "Cardiology",
    date: "Jul 15, 2026",
    readingTime: "6 min read",
    image: "https://images.unsplash.com/photo-1495555687398-3f50d6e79e1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a4",
    title: "Understanding Seasonal Allergies",
    description:
      "What triggers seasonal allergies in Mumbai's climate, and practical steps to manage symptoms effectively.",
    category: "Dermatology & ENT",
    date: "Jun 30, 2026",
    readingTime: "4 min read",
    image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a5",
    title: "Nutrition Tips for a Healthier Lifestyle",
    description:
      "Our in-house dietitians share practical, sustainable nutrition guidance for every stage of life.",
    category: "Nutrition",
    date: "Jun 10, 2026",
    readingTime: "5 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
  },
];
