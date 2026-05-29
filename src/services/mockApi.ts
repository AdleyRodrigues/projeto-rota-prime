import type { 
  UserProfile, User, Delivery, Shipment, PrimePoint, CourierRoute, 
  Earning, Review, ReportMetric, AdminMetric, DeliveryStatus
} from '../types';
import { 
  usersMock, deliveriesMock, primePointsMock, shipmentsMock, 
  reportsMock, courierRoutesMock, earningsMock, reviewsMock, adminMetricsMock 
} from '../data/mocks';

const DELAY = 500;

function simulateNetwork<T>(data: T): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(data), DELAY));
}

export const mockApi = {
  loginMock: (email: string, _password?: string): Promise<User> => {
    const user = usersMock.find(u => u.email === email);
    if (!user) return Promise.reject(new Error('User not found'));
    return simulateNetwork(user);
  },

  registerMock: (profile: UserProfile, payload: any): Promise<User> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: payload.name || 'New User',
      email: payload.email,
      phone: payload.phone || '',
      address: payload.address || '',
      profile,
    };
    return simulateNetwork(newUser);
  },

  getCurrentUserMock: (): Promise<User> => {
    return simulateNetwork(usersMock[0]); // Retorna o cliente por padrão no mock
  },

  getDeliveriesMock: (): Promise<Delivery[]> => {
    return simulateNetwork(deliveriesMock);
  },

  createDeliveryMock: (payload: Partial<Delivery>): Promise<Delivery> => {
    const newDelivery: Delivery = {
      ...payload,
      id: `#D${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    } as Delivery;
    return simulateNetwork(newDelivery);
  },

  updateDeliveryStatusMock: (deliveryId: string, status: DeliveryStatus): Promise<Delivery | undefined> => {
    const delivery = deliveriesMock.find(d => d.id === deliveryId);
    if (delivery) {
      delivery.status = status;
    }
    return simulateNetwork(delivery);
  },

  getPrimePointsMock: (): Promise<PrimePoint[]> => {
    return simulateNetwork(primePointsMock);
  },

  getShipmentsMock: (): Promise<Shipment[]> => {
    return simulateNetwork(shipmentsMock);
  },

  createShipmentMock: (payload: Partial<Shipment>): Promise<Shipment> => {
    const newShipment: Shipment = {
      ...payload,
      id: `#C${Math.floor(Math.random() * 1000)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    } as Shipment;
    return simulateNetwork(newShipment);
  },

  getCommerceReportsMock: (): Promise<ReportMetric[]> => {
    return simulateNetwork(reportsMock);
  },

  getCourierRouteMock: (): Promise<CourierRoute> => {
    return simulateNetwork(courierRoutesMock[0]);
  },

  advanceRouteStopMock: (_routeId: string): Promise<CourierRoute> => {
    const route = { ...courierRoutesMock[0] };
    if (route.currentStopIndex < route.stops.length) {
      route.stops[route.currentStopIndex].status = 'completed';
      route.currentStopIndex += 1;
    }
    return simulateNetwork(route);
  },

  getEarningsMock: (): Promise<Earning[]> => {
    return simulateNetwork(earningsMock);
  },

  getReviewsMock: (): Promise<Review[]> => {
    return simulateNetwork(reviewsMock);
  },

  getAdminMetricsMock: (): Promise<AdminMetric> => {
    return simulateNetwork(adminMetricsMock);
  },

  getAdminUsersMock: (): Promise<User[]> => {
    return simulateNetwork(usersMock);
  },

  getAdminDeliveriesMock: (): Promise<Delivery[]> => {
    return simulateNetwork(deliveriesMock);
  }
};
