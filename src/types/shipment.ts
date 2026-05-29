export type ShipmentStatus = 'pending' | 'in_route' | 'delivered' | 'canceled';
export type DeliveryType = 'standard' | 'express';

export interface Shipment {
  id: string;
  commerceName: string;
  recipientName: string;
  phone: string;
  address: string;
  district: string;
  region: string;
  itemsDescription: string;
  estimatedWeight: number;
  deliveryType: DeliveryType;
  estimatedCost: number;
  status: ShipmentStatus;
  createdAt: string;
}
