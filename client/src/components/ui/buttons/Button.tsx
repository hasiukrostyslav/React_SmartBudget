import clsx from 'clsx';
import { Link } from 'react-router';

import type { IconName } from '@/types/types';

import { BUTTON_STYLES } from '@/lib/constants/styles';

import Icon from '../icons/Icon';

interface ButtonProps {
  children?: React.ReactNode;
  variant: keyof typeof BUTTON_STYLES.VARIANTS;
  size: keyof typeof BUTTON_STYLES.SIZES;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  icon?: IconName;
  disabled?: boolean;
  className?: string;
  isLoading?: boolean;
  onClick?: () => void;
}

export default function Button({
  children,
  variant,
  size,
  type,
  href,
  icon,
  disabled,
  className,
  isLoading,
  onClick,
}: ButtonProps) {
  const { VARIANTS, SIZES, ICON_SIZES } = BUTTON_STYLES;

  if (href)
    return (
      <Link
        className={clsx(
          'flex items-center justify-center gap-2 border',
          'disabled:cursor-not-allowed',
          variant === 'primary' ? 'outline-round-md' : 'outline-input',
          VARIANTS[variant],
          SIZES[size],
          className,
        )}
        to={href}
      >
        <span className="flex items-center justify-center gap-2">
          {icon && <Icon size={ICON_SIZES[size]} name={icon} />}
          {children}
        </span>
      </Link>
    );

  return (
    <button
      className={clsx(
        'flex items-center justify-center gap-2 border',
        'disabled:cursor-not-allowed',
        variant === 'primary' ? 'outline-round-md' : 'outline-input',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading && (
          <Icon
            size={ICON_SIZES[size]}
            name={'loader-circle'}
            className={'animate-spin'}
          />
        )}

        {icon && !isLoading && <Icon size={ICON_SIZES[size]} name={icon} />}
        {!isLoading ? children : 'Savings...'}
      </span>
    </button>
  );
}
