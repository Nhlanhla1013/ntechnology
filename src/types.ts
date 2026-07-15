export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  techStack: string[];
  result: string;
  liveUrl?: string;
  whatsappUrl: string;
  // Details for our custom live CSS browser mockups
  mockupType: 'ecommerce' | 'saas' | 'portfolio' | 'analytics' | 'booking';
  primaryColor: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon component name
  whatsappUrl: string;
}

export interface PricingPackage {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
  whatsappUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'cms' | 'tools';
}
