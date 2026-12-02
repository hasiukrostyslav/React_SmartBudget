import clsx from 'clsx';

import type { INPUT_STYLES } from '@/lib/constants/styles';

interface InputLabelProps {
  label: string;
  htmlFor?: string;
  inputSize?: keyof typeof INPUT_STYLES.SIZES;
}

export default function InputLabel({
  label,
  htmlFor,
  inputSize = 'md',
}: InputLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={clsx(
        'text-heading dark:text-dark-heading block text-sm tracking-wider',
        inputSize === 'sm' ? 'mb-1' : 'mb-2',
      )}
    >
      {label}
    </label>
  );
}
