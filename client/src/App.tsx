import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ToastContainer } from 'react-toastify';

import { ThemeProvider } from './context';
import { ROUTES } from './lib/constants/routes';
import { lazyPage } from './lib/utils/lazyPage';
import { shouldRetryQuery } from './lib/utils/queryRetry';
import AppLayout from './pages/app/AppLayout';
import AuthLayout from './pages/auth/AuthLayout';
import ErrorPage from './pages/ErrorPage';
import NotFound from './pages/NotFound';
import GuestRoute from './routes/GuestRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import RedirectRoute from './routes/RedirectRoute';
import RouteErrorBoundary from './routes/RouteErrorBoundary';

const ForgotPasswordPage = lazyPage(
  () => import('./pages/auth/ForgotPasswordPage'),
);
const LoginPage = lazyPage(() => import('./pages/auth/LoginPage'));
const SignUpPage = lazyPage(() => import('./pages/auth/SignUpPage'));
const CardsPage = lazyPage(() => import('./pages/app/CardsPage'));
const DashboardPage = lazyPage(() => import('./pages/app/DashboardPage'));
const DepositsPage = lazyPage(() => import('./pages/app/DepositsPage'));
const LoansPage = lazyPage(() => import('./pages/app/LoansPage'));
const PaymentsPage = lazyPage(() => import('./pages/app/PaymentsPage'));
const ProfilePage = lazyPage(() => import('./pages/app/ProfilePage'));
const SavingsPage = lazyPage(() => import('./pages/app/SavingsPage'));
const SettingsPage = lazyPage(() => import('./pages/app/SettingsPage'));
const TransactionsPage = lazyPage(() => import('./pages/app/TransactionsPage'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetryQuery,
      staleTime: 30_000,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <RouteErrorBoundary fallback={<ErrorPage />}>
            <Routes>
              <Route
                path={ROUTES.AUTH}
                element={
                  <GuestRoute>
                    <AuthLayout />
                  </GuestRoute>
                }
              >
                <Route index element={<RedirectRoute />} />
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.SIGN_UP} element={<SignUpPage />} />
                <Route
                  path={ROUTES.FORGOT_PASSWORD}
                  element={<ForgotPasswordPage />}
                />
              </Route>
              <Route
                path={ROUTES.ROOT}
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
                <Route
                  path={ROUTES.TRANSACTIONS}
                  element={<TransactionsPage />}
                />
                <Route path={ROUTES.PAYMENTS} element={<PaymentsPage />} />
                <Route path={ROUTES.CARDS} element={<CardsPage />} />
                <Route path={ROUTES.SAVINGS} element={<SavingsPage />} />
                <Route path={ROUTES.LOANS} element={<LoansPage />} />
                <Route path={ROUTES.DEPOSITS} element={<DepositsPage />} />
                <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
                <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
                <Route index element={<RedirectRoute />} />
              </Route>
              <Route
                path="*"
                element={
                  <ProtectedRoute>
                    <NotFound />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </RouteErrorBoundary>
        </BrowserRouter>
      </ThemeProvider>
      <ToastContainer
        limit={3}
        closeButton={false}
        hideProgressBar
        toastStyle={{
          background: 'transparent',
          boxShadow: 'none',
          padding: 0,
          minHeight: 'unset',
          overflow: 'visible',
        }}
      />
      {/* <ReactQueryDevtools buttonPosition="top-left" /> */}
    </QueryClientProvider>
  );
}
