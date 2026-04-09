export type DonationCategory = 'food' | 'housing' | 'clothes' | 'money' | 'supplies' | 'medical' | 'education';
export type DonationCondition = 'new' | 'like-new' | 'good' | 'fair';
export type DonationStatus = 'available' | 'reserved' | 'completed';

export interface Donation {
  id: string;
  type: DonationCategory;
  title: string;
  description: string;
  quantity: number;
  quantityUnit: string;
  condition: DonationCondition;
  city: string;
  area: string;
  contactPhone?: string;
  contactEmail?: string;
  donorName: string;
  donorId: string;
  image?: string;
  status: DonationStatus;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'donor' | 'recipient';
  avatar?: string;
  joinedAt: string;
}

export interface RequestRecord {
  id: string;
  donationId: string;
  requesterId: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface FilterState {
  search: string;
  type: DonationCategory | 'all';
  location: string;
  condition: DonationCondition | 'all';
  status: DonationStatus | 'all';
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: 'donor' | 'recipient';
  joinedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role: 'donor' | 'recipient';
}
