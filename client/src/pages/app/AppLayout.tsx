import { Suspense } from 'react';

import { TooltipProvider } from '@radix-ui/react-tooltip';
import { Outlet } from 'react-router';

import RouteErrorBoundary from '@/routes/RouteErrorBoundary';

import Header from '@/components/layout/Header';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Sidebar from '@/components/layout/Sidebar';
import Button from '@/components/ui/buttons/Button';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Spinner from '@/components/ui/feedback/Spinner';

export default function AppLayout() {
  return (
    <section className="grid h-dvh grid-cols-[auto_1fr] grid-rows-[auto_1fr_auto]">
      <TooltipProvider>
        <Sidebar />
        <Header />
        <section className="relative min-h-0 overflow-y-auto px-7 py-6">
          <RouteErrorBoundary
            fallback={
              <SectionWrapper>
                <ErrorState type="SERVER_ERROR">
                  <Button
                    size="md"
                    variant="primary"
                    onClick={() => window.location.reload()}
                  >
                    Try again
                  </Button>
                </ErrorState>
              </SectionWrapper>
            }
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
