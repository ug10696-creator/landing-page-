
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  gridSize?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface PricingPlan {
  name: string;
  price: number;
  annualPrice: number;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
