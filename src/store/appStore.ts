import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  UserProfile, User, Delivery, Shipment, PrimePoint, CourierRoute, 
  Earning, Review, AdminMetric, DeliveryStatus
} from '../types';
import { 
  deliveriesMock, primePointsMock, shipmentsMock, courierRoutesMock, 
  earningsMock, reviewsMock, adminMetricsMock 
} from '../data/mocks';

interface AppState {
  // Persisted state
  selectedProfile: UserProfile | null;
  currentUser: User | null;
  isAuthenticated: boolean;

  // Ephemeral Operational state (Mocks)
  deliveries: Delivery[];
  shipments: Shipment[];
  courierRoute: CourierRoute | null;
  primePoints: PrimePoint[];
  earnings: Earning[];
  reviews: Review[];
  adminMetrics: AdminMetric | null;
  selectedPrimePoint: PrimePoint | null;

  // Actions
  setProfile: (profile: UserProfile) => void;
  setCurrentUser: (user: User | null) => void;
  login: (user: User) => void;
  logout: () => void;
  register: (user: User) => void;
  createDelivery: (delivery: Delivery) => void;
  updateDeliveryStatus: (id: string, status: DeliveryStatus) => void;
  createShipment: (shipment: Shipment) => void;
  advanceRouteStop: () => void;
  selectPrimePoint: (point: PrimePoint | null) => void;
  resetMocks: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial Persisted State
      selectedProfile: null,
      currentUser: null,
      isAuthenticated: false,

      // Initial Ephemeral State
      deliveries: [...deliveriesMock],
      shipments: [...shipmentsMock],
      courierRoute: { ...courierRoutesMock[0] },
      primePoints: [...primePointsMock],
      earnings: [...earningsMock],
      reviews: [...reviewsMock],
      adminMetrics: { ...adminMetricsMock },
      selectedPrimePoint: null,

      // Actions
      setProfile: (profile) => set({ selectedProfile: profile }),
      setCurrentUser: (user) => set({ currentUser: user }),
      
      login: (user) => set({ 
        currentUser: user, 
        isAuthenticated: true,
        selectedProfile: user.profile 
      }),
      
      logout: () => set({ 
        currentUser: null, 
        isAuthenticated: false,
        selectedProfile: null 
      }),
      
      register: (user) => set({ 
        currentUser: user, 
        isAuthenticated: true,
        selectedProfile: user.profile 
      }),

      createDelivery: (delivery) => set((state) => ({ 
        deliveries: [delivery, ...state.deliveries] 
      })),

      updateDeliveryStatus: (id, status) => set((state) => ({
        deliveries: state.deliveries.map(d => d.id === id ? { ...d, status } : d)
      })),

      createShipment: (shipment) => set((state) => ({
        shipments: [shipment, ...state.shipments]
      })),

      advanceRouteStop: () => set((state) => {
        if (!state.courierRoute) return state;
        const route = { ...state.courierRoute };
        if (route.currentStopIndex < route.stops.length) {
          route.stops[route.currentStopIndex].status = 'completed';
          route.currentStopIndex += 1;
        }
        return { courierRoute: route };
      }),

      selectPrimePoint: (point) => set({ selectedPrimePoint: point }),

      resetMocks: () => set({
        deliveries: [...deliveriesMock],
        shipments: [...shipmentsMock],
        courierRoute: { ...courierRoutesMock[0] },
        primePoints: [...primePointsMock],
        earnings: [...earningsMock],
        reviews: [...reviewsMock],
        adminMetrics: { ...adminMetricsMock },
      }),
    }),
    {
      name: 'rota-prime-storage',
      // Only persist auth-related state
      partialize: (state) => ({
        selectedProfile: state.selectedProfile,
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
