import clsx from 'clsx';
import { NavLink } from 'react-router';

import type { IconName } from '@/types/types';

import Icon from '../ui/icons/Icon';
import Tooltip from '../ui/overlays/Tooltip';

interface SidebarNavLinkProps {
  href: string;
  label: string;
  icon: IconName;
  isCollapsed: boolean;
}

export default function SidebarNavLink({
  href,
  label,
  icon,
  isCollapsed,
}: SidebarNavLinkProps) {
  const upperCaseLabel = label.replace(label[0], label[0].toUpperCase());

  return (
    <NavLink
      className={({ isActive }) =>
        clsx(
          `outline-round-sm flex items-center gap-3 rounded-xl text-xl sm:text-[15px]`,
          isActive
            ? 'bg-primary text-white'
            : 'text-body hover:bg-hover dark:text-dark-heading dark:hover:bg-dark-hover dark:hover:text-dark-heading',
          'px-6 py-3.5 transition-[padding] duration-500 ease-in-out sm:py-[0.55rem]',
          isCollapsed ? 'sm:px-[0.55rem]' : 'sm:px-6',
        )
      }
      to={href}
      end
    >
      <Tooltip label={isCollapsed ? upperCaseLabel : undefined} side="right">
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
        {upperCaseLabel}
      </span>
    </NavLink>
  );
}
