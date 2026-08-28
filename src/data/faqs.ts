export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    id: "f1",
    question: "How do I book an appointment?",
    answer:
      "You can book an appointment online through our Appointment section, call us directly at +91 98765 43210, or message us on WhatsApp. Our care team will confirm your slot within a few hours.",
  },
  {
    id: "f2",
    question: "Can I choose a specific doctor?",
    answer:
      "Yes. When booking, you can select your preferred department and doctor. You'll also see each doctor's next available slot before confirming.",
  },
  {
    id: "f3",
    question: "Do you accept walk-ins?",
    answer:
      "We recommend booking in advance for guaranteed slots, but walk-ins are welcome and accommodated based on same-day availability.",
  },
  {
    id: "f4",
    question: "What should I bring to my appointment?",
    answer:
      "Please carry a valid photo ID, any previous medical records or prescriptions, current medications list, and your insurance card if applicable.",
  },
  {
    id: "f5",
    question: "Can I reschedule my appointment?",
    answer:
      "Absolutely. You can reschedule up to 4 hours before your appointment via the confirmation link sent to you, or by calling our front desk.",
  },
  {
    id: "f6",
    question: "Do you provide diagnostic services?",
    answer:
      "Yes, our in-house diagnostic laboratory and digital imaging center offer a full range of tests with same-day reporting for most panels.",
  },
  {
    id: "f7",
    question: "Can I receive my reports digitally?",
    answer:
      "Yes. All diagnostic reports are available through our secure patient portal and can also be emailed directly to you upon request.",
  },
  {
    id: "f8",
    question: "What payment methods are accepted?",
    answer:
      "We accept UPI, all major credit/debit cards, net banking and cash. We also support cashless insurance claims subject to policy terms.",
  },
];
