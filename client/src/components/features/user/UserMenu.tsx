import clsx from 'clsx';

import type { IconName } from '@/types/types';

import { ROUTES, type AppRoutes } from '@/lib/constants/routes';
import { useSignOut } from '@/hooks/useSignOut';

import IconButton from '@/components/ui/buttons/IconButton';
import InlineButton from '@/components/ui/buttons/InlineButton';
import ThemeToggle from '@/components/ui/controls/ThemeToggle';
import Icon from '@/components/ui/icons/Icon';
import Copyright from '@/components/ui/typography/Copyright';

import MenuNavLink from './MenuNavLink';
import UserAvatar from './UserAvatar';

interface UserMenuProps {
  userName: string;
  abbreviation: string;
  isMenuOpened: boolean;
  onClose: () => void;
}

const NAV_LINKS_CONFIG: {
  type: 'setting' | 'logout';
  label: string;
  href?: AppRoutes;
  icon: IconName;
}[] = [
  { type: 'setting', label: 'profile', href: ROUTES.PROFILE, icon: 'user' },
  { type: 'setting', label: 'settings', href: ROUTES.SETTINGS, icon: 'tune' },
  { type: 'logout', label: 'log out', icon: 'log-out' },
] as const;

export default function UserMenu({
  userName,
  abbreviation,
  isMenuOpened,
  onClose,
}: UserMenuProps) {
  const { signOut } = useSignOut();

  return (
    <div
      className={clsx(
        isMenuOpened ? 'flex flex-col' : 'hidden',
        'bg-card dark:bg-dark-card px-6 py-6 sm:p-2.5',
        'sm:border-line-card sm:dark:border-dark-line sm:rounded-[14px] sm:border',
        'absolute top-0 right-0 z-50 origin-top sm:top-full sm:translate-y-1',
        'shadow-popover h-screen w-full sm:h-auto sm:min-w-max',
      )}
    >
      <div
        className={clsx(
          'flex items-center justify-between pb-6 sm:pb-2.5',
          'border-line-card dark:border-dark-line border-b',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <UserAvatar abbreviation={abbreviation} size="md" />
          <div className="flex flex-col gap-0.5">
            <h4 className="text-base font-semibold sm:text-sm">{userName}</h4>
            <p className="text-muted dark:text-dark-muted text-sm sm:text-xs">
              Personal account
            </p>
          </div>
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

      <nav
        className={clsx(
          'flex flex-col py-1.5',
          'border-line-card dark:border-dark-line border-b',
        )}
      >
        <div
          className={clsx(
            'border-line-card dark:border-dark-line border-b',
            'flex w-full flex-col pb-3 sm:pb-1.5',
          )}
        >
          {NAV_LINKS_CONFIG.filter((el) => el.type === 'setting').map((el) => (
            <MenuNavLink
              key={el.label}
              icon={el.icon}
              href={el.href}
              label={el.label}
              type={el.type}
            />
          ))}
          <div className="flex items-center justify-between sm:hidden">
            <div
              className={clsx(
                'flex items-center gap-3 rounded-xl px-2.5 py-5 text-xl sm:p-2.5 sm:text-sm',
                'text-secondary dark:text-dark-heading dark:hover:text-dark-heading',
              )}
            >
              <Icon name="theme" />
              <span>Theme</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
        <div className="py-3 pb-0 sm:pt-1.5">
          {NAV_LINKS_CONFIG.filter((el) => el.type === 'logout').map((el) => (
            <MenuNavLink
              key={el.label}
              icon={el.icon}
              label={el.label}
              type={el.type}
              onClick={signOut}
            />
          ))}
        </div>
      </nav>

      <div className="mt-auto flex flex-col items-center">
        <div className="flex gap-3 px-7 py-2">
          <InlineButton label="Privacy Policy" size="sm" />
          <InlineButton label="Terms and Conditions" size="sm" />
        </div>
        <Copyright size="sm" />
      </div>
    </div>
  );
}
