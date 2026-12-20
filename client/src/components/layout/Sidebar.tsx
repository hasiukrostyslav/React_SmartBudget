import { useState } from 'react';

import clsx from 'clsx';
import { Link } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';

import IconButton from '../ui/buttons/IconButton';
import AnimatedLogo from '../ui/logos/AnimatedLogo';
import Logo from '../ui/logos/Logo';
import Navbar from './Navbar';

interface SidebarProps {
  ref: React.Ref<HTMLElement>;
  isOpened: boolean;
  onClose: () => void;
}

export default function Sidebar({ ref, isOpened, onClose }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      ref={ref}
      className={clsx(
        isOpened ? 'absolute top-0 left-0 z-50 h-screen' : 'hidden',
        'row-span-full flex-col overflow-hidden border-r px-6 py-6 sm:relative sm:flex sm:p-4',
        'border-line-card dark:border-dark-line',
        'bg-card dark:bg-dark-card',
        'transition-[width] duration-1000 ease-in-out',
        isCollapsed ? 'w-full sm:w-18' : 'w-full sm:w-58',
      )}
    >
      <div className="mb-6 flex items-center justify-between sm:mb-0 sm:block">
        <Link className="outline-round-sm sm:hidden" to={ROUTES.DASHBOARD}>
          <Logo className="h-9" type="logo" />
        </Link>
        <div className="hidden sm:block">
          <AnimatedLogo isCollapsed={isCollapsed} />
        </div>
        <div className="block sm:hidden">
          <IconButton
            icon="close"
            label="Close"
            shape="square"
            size="lg"
            variant="secondary"
            onClick={onClose}
          />
        </div>
      </div>
      <Navbar isCollapsed={isCollapsed} />

      <span className="mt-auto hidden self-end sm:block">
        <IconButton
          icon="chevrons-left"
          label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          shape="square"
          size="form"
          variant="ghost"
          tooltipSide="right"
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          className={clsx(
            'transform transition-transform duration-500 ease-in-out',
            isCollapsed ? 'rotate-180' : 'rotate-0',
          )}
        />
      </span>
    </aside>
  );
}
