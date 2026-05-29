import type { Courier } from '../../types';

export const couriersMock: Courier[] = [
  {
    id: 'courier-1',
    userId: 'user-3',
    name: 'Ana',
    cpf: '222.333.444-55',
    phone: '(11) 98888-3333',
    address: 'Rua da Paz, 45',
    rating: 4.9,
    todayEarnings: 120.50,
    completedDeliveries: 8,
    positiveRate: 98,
  },
  {
    id: 'courier-2',
    userId: 'user-fake-carlos', // não tem usuário de login no momento
    name: 'Carlos Silva',
    cpf: '333.444.555-66',
    phone: '(11) 97777-4444',
    address: 'Rua das Pedras, 12',
    rating: 5.0,
    todayEarnings: 200.00,
    completedDeliveries: 15,
    positiveRate: 100,
  }
];
