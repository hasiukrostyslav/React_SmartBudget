import clsx from 'clsx';
import { NavLink as RouterNavLink } from 'react-router';

import type { IconName } from '@/types/types';

import Tooltip from '../atomic/Tooltip';
import Icon from '../icons/Icon';

interface NavLinkProps {
  href: string;
  label: string;
  icon: IconName;
  isCollapsed: boolean;
}

export default function NavLink({
  href,
  label,
  icon,
  isCollapsed,
}: NavLinkProps) {
  return (
    <RouterNavLink
      className={({ isActive }) =>
        clsx(
          `outline-round-sm flex items-center gap-3 rounded-xl text-[15px]`,
          isActive
            ? 'bg-primary text-white'
            : 'text-body hover:bg-hover dark:text-dark-heading dark:hover:bg-dark-hover dark:hover:text-dark-heading',
        )
      }
      style={{
        transition: 'padding 0.5s ease-in-out',
        padding: isCollapsed ? '0.55rem' : '0.55rem 1.5rem',
      }}
      to={href}
      end
    >
      <Tooltip label={isCollapsed ? label : undefined} side="right">
        <span className="shrink-0">
          <Icon name={icon} size={20} />
        </span>
      </Tooltip>
      <span
        className={clsx(
          'transition-transform duration-500 ease-out',
          isCollapsed ? 'translate-x-5 delay-500' : 'translate-x-0',
        )}
      >
        {label.replace(label[0], label[0].toUpperCase())}
      </span>
    </RouterNavLink>
  );
}
