import clsx from 'clsx';

import type { IconName } from '@/types/types';

import { useSignOut } from '@/hooks/useSignOut';

import Copyright from '../atomic/Copyright';
import InlineButton from '../buttons/InlineButton';
import MenuNavLink from './MenuNavLink';
import UserAvatar from './UserAvatar';

interface UserMenuProps {
  userName: string;
  abbreviation: string;
  isMenuExpanded: boolean;
}

const NAV_LINKS_CONFIG: {
  type: 'setting' | 'logout';
  label: string;
  icon: IconName;
}[] = [
  { type: 'setting', label: 'profile', icon: 'user' },
  { type: 'setting', label: 'settings', icon: 'tune' },
  { type: 'logout', label: 'log out', icon: 'log-out' },
] as const;

export default function UserMenu({
  userName,
  abbreviation,
  isMenuExpanded,
}: UserMenuProps) {
  const { signOut } = useSignOut();

  return (
    <div
      className={clsx(
        'absolute right-0 z-50 min-w-max origin-top translate-y-1 p-2.5',
        'border-line-card dark:border-dark-line rounded-[14px] border',
        'bg-card dark:bg-dark-card',
        'transition-all duration-400 ease-in',
        isMenuExpanded ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0',
      )}
    >
      <div
        className={clsx(
          'flex items-center gap-3 pb-2.5',
          'border-line-card dark:border-dark-line border-b',
        )}
      >
        <UserAvatar abbreviation={abbreviation} size="md" />
        <div className="flex flex-col gap-0.5">
          <h4 className="text-sm font-semibold">{userName}</h4>
          <p className="text-muted dark:text-dark-muted text-xs">
            Personal account
          </p>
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
            'flex w-full flex-col pb-1.5',
          )}
        >
          {NAV_LINKS_CONFIG.filter((el) => el.type === 'setting').map((el) => (
            <MenuNavLink
              key={el.label}
              icon={el.icon}
              href={`/${el.label}`}
              label={el.label}
              type={el.type}
            />
          ))}
        </div>
        <div className="pt-1.5">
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

      <div className="flex flex-col items-center">
        <div className="flex gap-3 px-7 py-2">
          <InlineButton label="Privacy Policy" size="sm" />
          <InlineButton label="Terms and Conditions" size="sm" />
        </div>
        <Copyright size="sm" />
      </div>
    </div>
  );
}
