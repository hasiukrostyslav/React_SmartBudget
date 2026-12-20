import { Navigate } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { useAuth } from '@/hooks/useAuth';

import Spinner from '@/components/ui/feedback/Spinner';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { session, isFetching, error } = useAuth();

  if (session) return children;

  if (error || !isFetching) return <Navigate to={ROUTES.LOGIN} replace />;

  return (
    <div className="relative h-dvh">
      <Spinner title="Checking your session" />
    </div>
  );
}
