
export interface Apartment {
  id: string;
  name: string;
  price: number;
  image: string;
  gallery: string[];
  features: string[];
  description: string;
  maxGuests: number;
  size: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  tag: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}
