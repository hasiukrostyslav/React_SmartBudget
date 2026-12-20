import { Suspense } from 'react';

import { TooltipProvider } from '@radix-ui/react-tooltip';
import clsx from 'clsx';
import { Outlet } from 'react-router';

import RouteErrorBoundary from '@/routes/RouteErrorBoundary';
import { useMenu } from '@/hooks/useMenu';

import Header from '@/components/layout/Header';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Sidebar from '@/components/layout/Sidebar';
import Button from '@/components/ui/buttons/Button';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Spinner from '@/components/ui/feedback/Spinner';

export default function AppLayout() {
  const {
    menuRef: sidebarRef,
    isMenuOpened: isSidebarOpened,
    handleOpen: handleOpenSidebar,
    handleClose: handleCloseSidebar,
  } = useMenu();

  return (
    <section
      className={clsx(
        'grid h-dvh grid-cols-1 grid-rows-[auto_1fr] sm:grid-cols-[auto_minmax(0,1fr)]',
      )}
    >
      <TooltipProvider>
        <Sidebar
          ref={sidebarRef}
          isOpened={isSidebarOpened}
          onClose={handleCloseSidebar}
        />
        <Header onOpenSidebar={handleOpenSidebar} />
        <section className="relative min-h-0 min-w-0 overflow-y-auto p-6">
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
