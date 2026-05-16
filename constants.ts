import { Product, MembershipPlan, Testimonial } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Whey Protein Isolate",
    category: "supplements",
    price: 59.99,
    image: "https://picsum.photos/400/400?random=1",
    description: "Ultra-pure whey protein isolate for maximum muscle recovery and growth. Available in Chocolate, Vanilla, and Strawberry.",
    rating: 4.8,
    reviews: 124,
    options: ["Chocolate", "Vanilla", "Strawberry"]
  },
  {
    id: 2,
    name: "Pre-Workout Ignite",
    category: "supplements",
    price: 39.99,
    image: "https://picsum.photos/400/400?random=2",
    description: "Explosive energy and focus matrix to crush your workouts.",
    rating: 4.6,
    reviews: 89,
    options: ["Fruit Punch", "Blue Raspberry"]
  },
  {
    id: 3,
    name: "Performance Tech Tee",
    category: "apparel",
    price: 29.99,
    image: "https://picsum.photos/400/400?random=3",
    description: "Moisture-wicking fabric aimed at keeping you cool during intense sessions.",
    rating: 4.5,
    reviews: 56,
    options: ["S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Adjustable Dumbbells Set",
    category: "equipment",
    price: 299.99,
    image: "https://picsum.photos/400/400?random=4",
    description: "Space-saving adjustable dumbbells ranging from 5 to 52.5 lbs.",
    rating: 4.9,
    reviews: 210
  },
  {
    id: 5,
    name: "Pro Lifting Belt",
    category: "accessories",
    price: 45.00,
    image: "https://picsum.photos/400/400?random=5",
    description: "Premium leather lifting belt for lumbar support.",
    rating: 4.7,
    reviews: 112,
    options: ["S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Yoga Mat Pro",
    category: "equipment",
    price: 35.00,
    image: "https://picsum.photos/400/400?random=6",
    description: "Non-slip high density foam mat.",
    rating: 4.4,
    reviews: 45
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 1,
    name: "Basic",
    price: 29,
    features: ["Access to gym floor", "Locker room access", "Free WiFi"],
  },
  {
    id: 2,
    name: "Pro",
    price: 59,
    features: ["All Basic features", "Group classes included", "1 Personal Training session/mo", "Sauna access"],
    recommended: true
  },
  {
    id: 3,
    name: "Elite",
    price: 99,
    features: ["All Pro features", "Unlimited Personal Training", "Nutrition plan", "Exclusive merchandise"],
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Member since 2021",
    text: "IronForge changed my life. The trainers are top-notch and the equipment is always pristine.",
    image: "https://picsum.photos/100/100?random=10"
  },
  {
    id: 2,
    name: "Mike Ross",
    role: "Pro Athlete",
    text: "The best gym in the city, hands down. The atmosphere pushes you to be your best self.",
    image: "https://picsum.photos/100/100?random=11"
  }
];