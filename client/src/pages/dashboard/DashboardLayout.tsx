import { Suspense } from 'react';

import { TooltipProvider } from '@radix-ui/react-tooltip';
import { Outlet } from 'react-router';

import Header from '@/components/layouts/Header';
import Sidebar from '@/components/layouts/Sidebar';
import RouteErrorBoundary from '@/components/routes/RouteErrorBoundary';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Spinner from '@/components/ui/feedback/Spinner';

export default function DashboardLayout() {
  return (
    <section className="grid h-dvh grid-cols-[auto_1fr] grid-rows-[auto_1fr_auto]">
      <TooltipProvider>
        <Sidebar />
        <Header />
        <section className="relative min-h-0 overflow-y-auto px-6 py-4">
          <RouteErrorBoundary
            fallback={<ErrorState type="server" withReload />}
          >
            <Suspense fallback={<Spinner />}>
              <Outlet />
            </Suspense>
          </RouteErrorBoundary>
        </section>
      </TooltipProvider>
    </section>
  );
}
