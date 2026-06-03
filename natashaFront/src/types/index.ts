export interface User {
  id: string;
  email: string;
  nickname: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  categories: string[];
  subCategories: Record<string, string[]>;
}

export interface Place {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviewCount: number;
  country: string;
  city: string;
  region?: string;
  categories: string[];
  subCategories: string[];
  description: string;
  reviews: Review[];
  similarPlaces?: string[];
}

export interface Review {
  id: string;
  userId: string;
  nickname: string;
  rating: number;
  text: string;
  date: string;
}

export interface FilterState {
  category: string | null;
  subCategory: string | null;
  geography: string[];
  sortByRating: 'asc' | 'desc' | null;
}

export interface Application {
  id: string;
  name: string;
  description: string;
  country: string;
  city: string;
  category: string;
  photoPreview?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  userId: string;
  userNickname: string;
}
