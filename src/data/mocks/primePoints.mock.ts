import type { PrimePoint } from '../../types';

export const primePointsMock: PrimePoint[] = [
  {
    id: 'pp-1',
    name: 'Mercado Central',
    address: 'Av. Principal, 1000',
    category: 'Mercado',
    rating: 4.8,
    openingHours: '08:00 - 22:00',
    distance: '1.2 km',
    region: 'Centro',
  },
  {
    id: 'pp-2',
    name: 'Farmácia Saúde',
    address: 'Av. Secundária, 500',
    category: 'Farmácia',
    rating: 4.9,
    openingHours: '24h',
    distance: '2.5 km',
    region: 'Bairro Novo',
  },
  {
    id: 'pp-3',
    name: 'Papelaria Estudante',
    address: 'Rua da Escola, 100',
    category: 'Papelaria',
    rating: 4.5,
    openingHours: '08:00 - 18:00',
    distance: '5.0 km',
    region: 'Região Norte',
  },
  {
    id: 'pp-4',
    name: 'Padaria Pão Quente',
    address: 'Rua do Forno, 10',
    category: 'Alimentação',
    rating: 4.7,
    openingHours: '06:00 - 20:00',
    distance: '0.8 km',
    region: 'Centro',
  }
];
