export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  image: string;
  description: string;
  openTime: string;
  closeTime: string;
  tables: Table[];
  reviews: Review[];
  availableSlots: TimeSlot[];
}

export interface Table {
  id: string;
  name: string;
  capacity: number;
  location: string;
  isAvailable: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface Booking {
  id: string;
  restaurantId: string;
  restaurantName: string;
  customerName: string;
  customerEmail: string;
  date: string;
  time: string;
  guests: number;
  tableId: string;
  tableName: string;
  allergies: string[];
  status: 'confirmed' | 'pending' | 'cancelled';
  notes: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'consumer' | 'restaurant';
}
