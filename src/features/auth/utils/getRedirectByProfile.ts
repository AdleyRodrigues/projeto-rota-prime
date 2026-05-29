import type { UserProfile } from '../../../types';

export const getRedirectByProfile = (profile: UserProfile | null): string => {
  switch (profile) {
    case 'customer':
      return '/customer/home';
    case 'commerce':
      return '/commerce/dashboard';
    case 'courier':
      return '/courier/dashboard';
    case 'admin':
      return '/admin/dashboard';
    default:
      return '/login';
  }
};
