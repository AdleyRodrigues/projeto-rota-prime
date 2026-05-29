export type DeliveryStatus = 'pending' | 'collected' | 'in_route' | 'nearby' | 'delivered' | 'canceled';

export interface Delivery {
  id: string;
  customerName: string;
  pickupAddress: string;
  deliveryAddress: string;
  region: string;
  productType: string;
  estimatedWeight: number;
  urgent: boolean;
  estimatedPrice: number;
  status: DeliveryStatus;
  courierName?: string;
  courierPhone?: string;
  courierRating?: number;
  estimatedTime?: string;
  createdAt: string;
}
