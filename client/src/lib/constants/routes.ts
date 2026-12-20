export const ROUTES = {
  ROOT: '/',
  AUTH: '/auth',
  LOGIN: '/auth/login',
  SIGN_UP: '/auth/signup',
  FORGOT_PASSWORD: '/auth/forgot-password',
  DASHBOARD: '/dashboard',
  TRANSACTIONS: '/transactions',
  PAYMENTS: '/payments',
  CARDS: '/cards',
  SAVINGS: '/savings',
  LOANS: '/loans',
  DEPOSITS: '/deposits',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

export type AppRoutes = (typeof ROUTES)[keyof typeof ROUTES];
