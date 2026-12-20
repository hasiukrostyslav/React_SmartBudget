import { Navigate } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { useAuth } from '@/hooks/useAuth';

import Spinner from '@/components/ui/feedback/Spinner';

export default function GuestRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { session, isPending } = useAuth();

  if (isPending)
    return (
      <div className="relative h-dvh">
        <Spinner title="Checking your session" />
      </div>
    );

  if (session) return <Navigate to={ROUTES.DASHBOARD} replace />;

  return children;
}
