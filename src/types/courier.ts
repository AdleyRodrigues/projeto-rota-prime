export interface Courier {
  id: string;
  userId: string;
  name: string;
  cpf: string;
  phone: string;
  address: string;
  rating: number;
  todayEarnings: number;
  completedDeliveries: number;
  positiveRate: number;
}

export type RouteStopStatus = 'pending' | 'completed' | 'canceled';

export interface RouteStop {
  id: string;
  deliveryId: string;
  customerName: string;
  address: string;
  region: string;
  distance: string;
  price: number;
  status: RouteStopStatus;
  order: number;
}

export interface CourierRoute {
  id: string;
  courierId: string;
  region: string;
  progress: number;
  currentStopIndex: number;
  optimized: boolean;
  estimatedTimeSavingPercent: number;
  stops: RouteStop[];
}
