import type { Commerce } from '../../types';

export const commercesMock: Commerce[] = [
  {
    id: 'commerce-1',
    userId: 'user-2',
    name: 'Mercado Central',
    cnpj: '00.000.000/0001-00',
    phone: '(11) 3333-2222',
    address: 'Av. Principal, 1000',
    rating: 4.8,
    todayDeliveries: 15,
    todayRevenue: 450.00,
    averageRate: 4.9,
    isPrimePoint: true,
  }
];
