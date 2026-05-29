import type { UserProfile } from './profile';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  profile: UserProfile;
  avatarUrl?: string;
}

export interface Customer {
  id: string;
  userId: string;
  name: string;
  cpf: string;
  phone: string;
  address: string;
}

export interface Commerce {
  id: string;
  userId: string;
  name: string;
  cnpj: string;
  phone: string;
  address: string;
  rating: number;
  todayDeliveries: number;
  todayRevenue: number;
  averageRate: number;
  isPrimePoint: boolean;
}
