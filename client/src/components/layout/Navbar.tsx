import clsx from 'clsx';

import type { IconName } from '@/types/types';

import { ROUTES, type AppRoutes } from '@/lib/constants/routes';

import SidebarNavLink from './SidebarNavLink';

interface NavbarProps {
  isCollapsed: boolean;
}

const NAV_LINKS_CONFIG: {
  type: 'main' | 'setting';
  page: string;
  href: AppRoutes;
  icon: IconName;
}[] = [
  {
    type: 'main',
    page: 'dashboard',
    href: ROUTES.DASHBOARD,
    icon: 'dashboard',
  },
  {
    type: 'main',
    page: 'transactions',
    href: ROUTES.TRANSACTIONS,
    icon: 'transfer',
  },
  { type: 'main', page: 'payments', href: ROUTES.PAYMENTS, icon: 'send' },
  { type: 'main', page: 'cards', href: ROUTES.CARDS, icon: 'card' },
  { type: 'main', page: 'savings', href: ROUTES.SAVINGS, icon: 'target' },
  { type: 'main', page: 'loans', href: ROUTES.LOANS, icon: 'percent' },
  { type: 'main', page: 'deposits', href: ROUTES.DEPOSITS, icon: 'taxes' },
  { type: 'setting', page: 'profile', href: ROUTES.PROFILE, icon: 'user' },
  { type: 'setting', page: 'settings', href: ROUTES.SETTINGS, icon: 'tune' },
] as const;

export default function Navbar({ isCollapsed }: NavbarProps) {
  return (
    <nav className="mt-4 flex flex-col gap-3">
      {NAV_LINKS_CONFIG.filter((el) => el.type === 'main').map((el) => (
        <SidebarNavLink
          key={el.page}
          icon={el.icon}
          href={el.href}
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
            href={el.href}
            label={el.page}
            isCollapsed={isCollapsed}
          />
        ))}
      </div>
    </nav>
  );
}
