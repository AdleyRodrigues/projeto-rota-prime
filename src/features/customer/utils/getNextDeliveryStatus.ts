import type { DeliveryStatus } from '../../../types';

export const getNextDeliveryStatus = (currentStatus: DeliveryStatus): DeliveryStatus => {
  switch (currentStatus) {
    case 'pending':
      return 'collected';
    case 'collected':
      return 'in_route';
    case 'in_route':
      return 'nearby';
    case 'nearby':
      return 'delivered';
    case 'delivered':
      return 'delivered';
    case 'canceled':
      return 'canceled';
    default:
      return 'pending';
  }
};
