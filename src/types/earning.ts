export type EarningStatus = 'pending' | 'paid';

export interface Earning {
  id: string;
  date: string;
  deliveriesCount: number;
  amount: number;
  status: EarningStatus;
}
