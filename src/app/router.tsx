import { createBrowserRouter } from 'react-router-dom';
import { MobileAppLayout } from '../layouts/MobileAppLayout';
import { VisualPreviewPage } from '../features/auth/VisualPreviewPage';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { ProfileSelectionPage } from '../features/auth/pages/ProfileSelectionPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { CustomerHomePage } from '../features/customer/pages/CustomerHomePage';
import { CreateDeliveryPage } from '../features/customer/pages/CreateDeliveryPage';
import { TrackingPage } from '../features/customer/pages/TrackingPage';
import { PrimePointsPage } from '../features/customer/pages/PrimePointsPage';
import { CommerceDashboardPage } from '../features/commerce/pages/CommerceDashboardPage';
import { CreateShipmentPage } from '../features/commerce/pages/CreateShipmentPage';
import { CommerceHistoryPage } from '../features/commerce/pages/CommerceHistoryPage';
import { CommerceReportsPage } from '../features/commerce/pages/CommerceReportsPage';
import { BatchPickupPage } from '../features/commerce/pages/BatchPickupPage';
import { CourierDashboardPage } from '../features/courier/pages/CourierDashboardPage';
import { RouteInProgressPage } from '../features/courier/pages/RouteInProgressPage';
import { EarningsPage } from '../features/courier/pages/EarningsPage';
import { ReviewsPage } from '../features/courier/pages/ReviewsPage';
import { AdminDashboardPage } from '../features/admin/pages/AdminDashboardPage';
import { AdminUsersPage } from '../features/admin/pages/AdminUsersPage';
import { AdminDeliveriesPage } from '../features/admin/pages/AdminDeliveriesPage';
import { AdminPrimePointsPage } from '../features/admin/pages/AdminPrimePointsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MobileAppLayout />,
    children: [
      {
        index: true,
        element: <ProfileSelectionPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register/customer',
        element: <RegisterPage />,
      },
      {
        path: 'register/commerce',
        element: <RegisterPage />,
      },
      {
        path: 'register/courier',
        element: <RegisterPage />,
      },
      {
        path: 'preview',
        element: <VisualPreviewPage />,
      },
      // Placeholders
      {
        path: 'customer/home',
        element: <CustomerHomePage />,
      },
      {
        path: 'customer/create-delivery',
        element: <CreateDeliveryPage />,
      },
      {
        path: 'customer/tracking/:id',
        element: <TrackingPage />,
      },
      {
        path: 'customer/prime-points',
        element: <PrimePointsPage />,
      },
      {
        path: 'commerce/dashboard',
        element: <CommerceDashboardPage />,
      },
      {
        path: 'commerce/create-shipment',
        element: <CreateShipmentPage />,
      },
      {
        path: 'commerce/history',
        element: <CommerceHistoryPage />,
      },
      {
        path: 'commerce/reports',
        element: <CommerceReportsPage />,
      },
      {
        path: 'commerce/batch-pickup',
        element: <BatchPickupPage />,
      },
      {
        path: 'courier/dashboard',
        element: <CourierDashboardPage />,
      },
      {
        path: 'courier/route',
        element: <RouteInProgressPage />,
      },
      {
        path: 'courier/earnings',
        element: <EarningsPage />,
      },
      {
        path: 'courier/reviews',
        element: <ReviewsPage />,
      },
      {
        path: 'admin',
        children: [
          {
            path: 'dashboard',
            element: <AdminDashboardPage />,
          },
          {
            path: 'users',
            element: <AdminUsersPage />,
          },
          {
            path: 'deliveries',
            element: <AdminDeliveriesPage />,
          },
          {
            path: 'prime-points',
            element: <AdminPrimePointsPage />,
          }
        ]
      }
    ],
  },
]);
