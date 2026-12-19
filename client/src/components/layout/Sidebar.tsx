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
        'relative row-span-full hidden flex-col overflow-hidden border-r p-4 sm:flex',
        'border-line-card dark:border-dark-line',
        'bg-card dark:bg-dark-card',
        'transition-[width] duration-1000 ease-in-out',
        isCollapsed ? 'w-18' : 'w-58',
      )}
    >
      <AnimatedLogo isCollapsed={isCollapsed} />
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
