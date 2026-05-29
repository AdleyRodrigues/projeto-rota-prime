import type { Shipment } from '../../types';

export const shipmentsMock: Shipment[] = [
  {
    id: '#C894',
    commerceName: 'Mercado Central',
    recipientName: 'Roberto',
    phone: '(11) 95555-6666',
    address: 'Av. das Indústrias, 200',
    district: 'Centro',
    region: 'Centro',
    itemsDescription: 'Caixa Padrão',
    estimatedWeight: 10.0,
    deliveryType: 'standard',
    estimatedCost: 35.00,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
];
