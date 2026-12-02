import { clsx } from 'clsx';

import type { IconName } from '@/types/types';

import { INPUT_STYLES } from '@/lib/constants/styles';

import Icon from '../icons/Icon';

interface InputIconProps {
  name: IconName;
  inputSize: keyof typeof INPUT_STYLES.SIZES;
}

export default function InputIcon({ name, inputSize }: InputIconProps) {
  const { ICON_SIZES } = INPUT_STYLES;

  return (
    <Icon
      className={clsx(
        'text-placeholder dark:text-dark-placeholder absolute',
        'top-1/2 left-3.5 -translate-y-1/2',
      )}
      size={ICON_SIZES[inputSize]}
      name={name}
    />
  );
}
