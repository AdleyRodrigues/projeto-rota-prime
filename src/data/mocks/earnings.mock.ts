import type { Earning } from '../../types';

export const earningsMock: Earning[] = [
  {
    id: 'earning-1',
    date: '2026-05-27',
    deliveriesCount: 12,
    amount: 180.50,
    status: 'paid',
  },
  {
    id: 'earning-2',
    date: '2026-05-28',
    deliveriesCount: 8,
    amount: 120.50,
    status: 'pending',
  }
];
