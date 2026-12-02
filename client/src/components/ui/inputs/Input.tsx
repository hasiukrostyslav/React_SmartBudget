import { useId } from 'react';

import clsx from 'clsx';

import type { IconName } from '@/types/types';

import type { ButtonRole } from '@/lib/constants/enums';
import { INPUT_STYLES } from '@/lib/constants/styles';

import InputButton from './InputButton';
import InputError from './InputError';
import InputIcon from './InputIcon';
import InputLabel from './InputLabel';
import InputRangeButtons from './InputRangeButtons';

interface InputProps {
  name: string;
  label?: string;
  value?: string;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
  icon?: IconName;
  groupPosition?: 'start' | 'end';
  type?: 'text' | 'number' | 'password';
  autoComplete?: string;
  step?: number | 'any';
  ref?: React.Ref<HTMLInputElement>;
  size?: keyof typeof INPUT_STYLES.SIZES;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  trailingButton?: {
    role: ButtonRole;
    onClick: () => void;
  };
  rangeButtons?: { onIncrease: () => void; onDecrease: () => void };
}

export default function Input({
  name,
  label,
  value,
  disabled,
  placeholder,
  error,
  icon,
  groupPosition,
  type = 'text',
  autoComplete = 'off',
  step,
  ref,
  size = 'lg',
  onChange,
  trailingButton,
  rangeButtons,
  ...props
}: InputProps) {
  const id = useId();
  const inputId = `${name}-${id}`;
  const errorId = `${inputId}-error`;

  const { SIZES } = INPUT_STYLES;

  return (
    <div className={clsx('relative', error ? 'mb-4.5' : '')}>
      {label && <InputLabel label={label} htmlFor={inputId} inputSize={size} />}

      <div className="relative">
        {icon && <InputIcon name={icon} inputSize={size} />}

        <input
          {...props}
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          name={name}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          type={type}
          min={type === 'number' ? 0 : undefined}
          step={step}
          className={clsx(
            'outline-input text-heading dark:bg-dark-input bg-card w-full border',
            'border-line-strong dark:border-dark-line dark:text-dark-heading',
            'hover:border-muted dark:hover:border-dark-line-strong',
            'placeholder:text-placeholder dark:placeholder:text-dark-placeholder',
            'aria-invalid:border-danger-text dark:aria-invalid:border-dark-danger-text aria-invalid:border-[1.5px]',
            'disabled:border-line disabled:bg-subtle disabled:text-placeholder disabled:cursor-not-allowed',
            'dark:disabled:border-dark-hover dark:disabled:bg-dark-card dark:disabled:text-dark-placeholder',
            SIZES[size],
            icon ? 'pr-3.5 pl-10' : 'px-3.5',
            trailingButton ? 'pr-10' : '',
            groupPosition === 'start' && 'rounded-l-none',
            groupPosition === 'end' && 'rounded-r-none',
          )}
        />

        {((trailingButton && trailingButton.role !== 'clear') ||
          (trailingButton && trailingButton.role === 'clear' && value)) && (
          <InputButton
            inputSize={size}
            role={trailingButton.role}
            onClick={trailingButton.onClick}
          />
        )}

        {rangeButtons && (
          <InputRangeButtons
            onIncrease={rangeButtons.onIncrease}
            onDecrease={rangeButtons.onDecrease}
          />
        )}
      </div>

      {error && <InputError id={errorId} message={error} />}
    </div>
  );
}
