export interface MenuItem {
  id: string;
  name: string;
  marathiName: string;
  price: number;
  rating: number;
  category: 'starters' | 'main-course' | 'paneer' | 'khandeshi' | 'punjabi' | 'chinese' | 'south-indian' | 'jain' | 'rice' | 'breads' | 'desserts' | 'beverages';
  description: string;
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  isJainFriendly?: boolean;
}

export interface Specialty {
  id: string;
  title: string;
  marathiTitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'interior' | 'family-dining' | 'special-events' | 'kitchen';
  image: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  image: string;
}

export interface Reservation {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequest?: string;
}
