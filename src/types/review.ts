export interface Review {
  id: string;
  customerName: string;
  deliveryId: string;
  rating: number;
  comment: string;
  date: string;
  highlighted?: boolean;
}
