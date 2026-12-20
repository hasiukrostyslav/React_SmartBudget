import { Navigate } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { useAuth } from '@/hooks/useAuth';

export default function GuestRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { session } = useAuth();

  if (session) return <Navigate to={ROUTES.DASHBOARD} replace />;

  return children;
}
