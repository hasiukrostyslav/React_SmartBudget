import { useLocation } from 'react-router';

import ErrorBoundary from '@/components/ui/feedback/ErrorBoundary';

export default function RouteErrorBoundary({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
}) {
  const { key } = useLocation();

  return (
    <ErrorBoundary resetKey={key} fallback={fallback}>
      {children}
    </ErrorBoundary>
  );
}
