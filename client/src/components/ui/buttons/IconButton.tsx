import clsx from 'clsx';

import type { IconName } from '@/types/types';

import { BUTTON_STYLES } from '@/lib/constants/styles';

import Icon from '../icons/Icon';
import Tooltip from '../overlays/Tooltip';

interface IconButtonProps {
  icon: IconName;
  label: string;
  shape: 'round' | 'square';
  size: keyof typeof BUTTON_STYLES.ICON_SIZES;
  variant: keyof typeof BUTTON_STYLES.VARIANTS;
  tooltipSide?: 'top' | 'right' | 'bottom' | 'left';
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export default function IconButton({
  icon,
  size,
  shape = 'square',
  variant,
  label,
  tooltipSide,
  type = 'button',
  className,
  disabled,
  onClick,
}: IconButtonProps) {
  const { VARIANTS, ICON_SIZES } = BUTTON_STYLES;

  return (
    <Tooltip label={label} side={tooltipSide}>
      <button
        type={type}
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
        className={clsx(
          'flex items-center justify-center border',
          'outline-input p-2 disabled:cursor-not-allowed',
          shape === 'round' ? 'rounded-full' : 'rounded-lg',
          VARIANTS[variant],
        )}
      >
        <Icon className={className} name={icon} size={ICON_SIZES[size]} />
      </button>
    </Tooltip>
  );
}
