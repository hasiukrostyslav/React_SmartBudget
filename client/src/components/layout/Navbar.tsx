import clsx from 'clsx';

import type { IconName } from '@/types/types';

import SidebarNavLink from './SidebarNavLink';

interface NavbarProps {
  isCollapsed: boolean;
}

const NAV_LINKS_CONFIG: {
  type: 'main' | 'setting';
  page: string;
  icon: IconName;
}[] = [
  { type: 'main', page: 'dashboard', icon: 'dashboard' },
  { type: 'main', page: 'transactions', icon: 'transfer' },
  { type: 'main', page: 'payments', icon: 'send' },
  { type: 'main', page: 'cards', icon: 'card' },
  { type: 'main', page: 'savings', icon: 'target' },
  { type: 'main', page: 'loans', icon: 'percent' },
  { type: 'main', page: 'deposits', icon: 'taxes' },
  { type: 'setting', page: 'profile', icon: 'user' },
  { type: 'setting', page: 'settings', icon: 'tune' },
] as const;

export default function Navbar({ isCollapsed }: NavbarProps) {
  return (
    <nav className="mt-4 flex flex-col gap-3">
      {NAV_LINKS_CONFIG.filter((el) => el.type === 'main').map((el) => (
        <SidebarNavLink
          key={el.page}
          icon={el.icon}
          href={`/${el.page}`}
          label={el.page}
          isCollapsed={isCollapsed}
        />
      ))}

      <div
        className={clsx(
          'border-line-card dark:border-dark-line flex flex-col gap-3 border-t-2',
          'mt-3 pt-5 sm:mt-0 sm:pt-3',
        )}
      >
        {NAV_LINKS_CONFIG.filter((el) => el.type === 'setting').map((el) => (
          <SidebarNavLink
            key={el.page}
            icon={el.icon}
            href={`/${el.page}`}
            label={el.page}
            isCollapsed={isCollapsed}
          />
        ))}
      </div>
    </nav>
  );
}
