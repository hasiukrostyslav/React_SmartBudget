import { useState } from 'react';

import clsx from 'clsx';

import IconButton from '../ui/buttons/IconButton';
import AnimatedLogo from '../ui/logos/AnimatedLogo';
import Navbar from './Navbar';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        'relative row-span-full flex flex-col overflow-hidden border-r px-4 py-2.5',
        'border-line-card dark:border-dark-line',
        'bg-card dark:bg-dark-card',
        'transition-[width] duration-1000 ease-in-out',
        isCollapsed ? 'w-18' : 'w-58',
      )}
    >
      <AnimatedLogo isCollapsed={isCollapsed} />
      <Navbar isCollapsed={isCollapsed} />

      <IconButton
        onClick={() => setIsCollapsed((collapsed) => !collapsed)}
        iconName="chevrons-left"
        size={24}
        shape="square"
        variant="ghost"
        tooltipLabel={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        tooltipSide="right"
        className="text-muted hover:bg-hover dark:text-dark-muted dark:hover:bg-dark-hover dark:hover:text-dark-heading mt-auto self-end"
        iconClassName={clsx(
          'transform transition-transform duration-500 ease-in-out',
          isCollapsed ? 'rotate-180' : 'rotate-0',
        )}
      />
    </aside>
  );
}
