export interface Product {
  id: number;
  name: string;
  category: 'supplements' | 'apparel' | 'equipment' | 'accessories';
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  options?: string[]; // e.g., sizes or flavors
}

export interface CartItem extends Product {
  quantity: number;
  selectedOption?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface MembershipPlan {
  id: number;
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  image: string;
}