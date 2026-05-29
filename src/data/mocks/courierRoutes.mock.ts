import type { CourierRoute } from '../../types';

export const courierRoutesMock: CourierRoute[] = [
  {
    id: 'route-1',
    courierId: 'user-3', // Ana
    region: 'Centro',
    progress: 33,
    currentStopIndex: 1,
    optimized: true,
    estimatedTimeSavingPercent: 15,
    stops: [
      {
        id: 'stop-1',
        deliveryId: '#D403',
        customerName: 'Pedro',
        address: 'Rua Gama, 30',
        region: 'Centro',
        distance: '1.2 km',
        price: 12.00,
        status: 'completed',
        order: 1,
      },
      {
        id: 'stop-2',
        deliveryId: '#D404',
        customerName: 'Lucas',
        address: 'Av. Delta, 40',
        region: 'Centro',
        distance: '3.5 km',
        price: 25.00,
        status: 'pending',
        order: 2,
      },
      {
        id: 'stop-3',
        deliveryId: '#D405',
        customerName: 'Julia',
        address: 'Rua Epsilon, 50',
        region: 'Centro',
        distance: '2.0 km',
        price: 18.00,
        status: 'pending',
        order: 3,
      }
    ]
  }
];
