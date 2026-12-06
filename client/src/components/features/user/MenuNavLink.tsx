import clsx from 'clsx';
import { NavLink } from 'react-router';

import type { IconName } from '@/types/types';

import Icon from '@/components/ui/icons/Icon';

interface MenuNavLinkProps {
  href?: string;
  label: string;
  icon: IconName;
  type: 'setting' | 'logout';
  onClick?: () => void;
}

export default function MenuNavLink({
  href = '',
  label,
  icon,
  type,
  onClick,
}: MenuNavLinkProps) {
  const className = clsx(
    `outline-round-sm flex grow w-full items-center gap-3 rounded-xl p-2.5  text-sm`,
    'hover:bg-hover dark:hover:bg-dark-hover',
    type === 'setting'
      ? 'text-secondary dark:text-dark-heading dark:hover:text-dark-heading'
      : 'dark:text-dark-danger-text text-danger-text',
  );

  const children = (
    <>
      <span className="shrink-0">
        <Icon name={icon} size={18} />
      </span>
      <span>{label.replace(label[0], label[0].toUpperCase())}</span>
    </>
  );

  if (href)
    return (
      <NavLink className={className} to={href} end>
        {children}
      </NavLink>
    );
  else
    return (
      <button onClick={onClick} className={className}>
        {children}
      </button>
    );
}
