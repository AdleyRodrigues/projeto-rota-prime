import type { Review } from '../../types';

export const reviewsMock: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Luan',
    deliveryId: '#123',
    rating: 5,
    comment: 'Entrega super rápida! Entregador muito educado.',
    date: '2026-05-27',
    highlighted: true,
  },
  {
    id: 'rev-2',
    customerName: 'Maria',
    deliveryId: '#D402',
    rating: 4,
    comment: 'Tudo certo, chegou um pouco amassado mas nada demais.',
    date: '2026-05-26',
  }
];
