import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ToastContainer } from 'react-toastify';

import { ThemeProvider } from './context';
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

// Pages load on demand: the login screen doesn't ship the dashboard, and
// each dashboard page downloads only when it is first visited. lazyPage
// reloads once if a chunk fails to load, e.g. after a deploy.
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
      // Data this fresh is reused on mount and window focus, not refetched.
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
                path="auth"
                element={
                  <GuestRoute>
                    <AuthLayout />
                  </GuestRoute>
                }
              >
                <Route index element={<RedirectRoute />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="signup" element={<SignUpPage />} />
                <Route
                  path="forgot-password"
                  element={<ForgotPasswordPage />}
                />
              </Route>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="transactions" element={<TransactionsPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="cards" element={<CardsPage />} />
                <Route path="savings" element={<SavingsPage />} />
                <Route path="loans" element={<LoansPage />} />
                <Route path="deposits" element={<DepositsPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route index element={<RedirectRoute />} />
              </Route>
              <Route path="*" element={<NotFound />} />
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
