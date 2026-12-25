export interface MenuItem { name: string; price: string; description?: string; image?: string; }
export interface MenuCategory { title: string; items: MenuItem[]; }

export interface Testimonial {
  quote: string;
  author: string;
}

export interface NavItem { label: string; href: string; }

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  guestCount?: string;
  message?: string;
}

export interface CateringFormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  message: string;
}
