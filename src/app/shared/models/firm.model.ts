export interface FirmInfo {
  name: string;
  monogram: string;
  tagline: string;
  since: number;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
}

export interface Attorney {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface FirmValue {
  title: string;
  desc: string;
}
