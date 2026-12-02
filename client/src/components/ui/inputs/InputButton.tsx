import { clsx } from 'clsx';

import { BUTTON_ROLE, type ButtonRole } from '@/lib/constants/enums';
import { INPUT_STYLES } from '@/lib/constants/styles';

import Icon from '../icons/Icon';

const ROLE_LABEL: Record<ButtonRole, string> = {
  clear: 'Clear',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  increaseValue: 'Increase value',
  decreaseValue: 'Decrease value',
};

interface InputButtonProps {
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  inputSize: keyof typeof INPUT_STYLES.SIZES;
  role: ButtonRole;
  inRange?: boolean;
  iconSize?: number;
}

export default function InputButton({
  onClick,
  role,
  inRange,
  inputSize,
}: InputButtonProps) {
  return (
    <button
      type="button"
      aria-label={ROLE_LABEL[role]}
      className={clsx(
        'outline-round-sm',
        inRange ? '' : 'absolute top-1/2 right-3.5 -translate-y-1/2',
      )}
      onClick={onClick}
    >
      <Icon
        className="text-placeholder dark:text-dark-placeholder"
        size={INPUT_STYLES.ICON_SIZES[inputSize]}
        name={BUTTON_ROLE[role]}
      />
    </button>
  );
}
