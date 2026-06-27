export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'entrée' | 'plat' | 'dessert' | 'wine';
  ingredients: string[];
  isSignature?: boolean;
  isChefRecommendation?: boolean;
  isGlutenFree?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  calories?: number;
  image?: string;
}

export interface Salon {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  description: string;
  image: string;
  highlight: string;
}

export interface StoryMilestone {
  year: string;
  title: string;
  organization: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  badge: string;
  price: string;
  bgImage: string;
}
