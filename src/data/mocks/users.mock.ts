import type { User } from '../../types';

export const usersMock: User[] = [
  {
    id: 'user-1',
    name: 'Luan',
    email: 'luan@cliente.com',
    phone: '(11) 99999-1111',
    address: 'Rua das Flores, 123',
    profile: 'customer',
  },
  {
    id: 'user-2',
    name: 'Mercado Central',
    email: 'contato@mercadocentral.com',
    phone: '(11) 3333-2222',
    address: 'Av. Principal, 1000',
    profile: 'commerce',
  },
  {
    id: 'user-3',
    name: 'Ana',
    email: 'ana@entregadora.com',
    phone: '(11) 98888-3333',
    address: 'Rua da Paz, 45',
    profile: 'courier',
  },
  {
    id: 'user-4',
    name: 'Admin Rota Prime',
    email: 'admin@rotaprime.com',
    phone: '(11) 0000-0000',
    address: 'Sede Rota Prime',
    profile: 'admin',
  },
];
