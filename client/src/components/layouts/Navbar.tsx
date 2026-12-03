import type { IconName } from '@/types/types';

import NavLink from '../ui/links/NavLink';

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
        <NavLink
          key={el.page}
          iconName={el.icon}
          href={`/${el.page}`}
          label={el.page.replace(el.page[0], el.page[0].toUpperCase())}
          isCollapsed={isCollapsed}
        />
      ))}

      <div className="border-line-card dark:border-dark-line flex flex-col gap-3 border-t-2 pt-3">
        {NAV_LINKS_CONFIG.filter((el) => el.type === 'setting').map((el) => (
          <NavLink
            key={el.page}
            iconName={el.icon}
            href={`/${el.page}`}
            label={el.page.replace(el.page[0], el.page[0].toUpperCase())}
            isCollapsed={isCollapsed}
          />
        ))}
      </div>
    </nav>
  );
}
