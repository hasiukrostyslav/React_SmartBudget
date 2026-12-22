import clsx from 'clsx';

import Icon from '../icons/Icon';

interface FormErrorProps {
  message?: string;
}

export default function FormError({ message }: FormErrorProps) {
  return (
    <div
      className={clsx(
        'mb-3 flex items-center gap-2 rounded-md px-3 py-2.5',
        'bg-danger-bg text-danger-text dark:bg-dark-danger-bg dark:text-dark-danger-text',
      )}
    >
      <Icon name="error" size={16} />
      <span className="text-xs">{message}</span>
    </div>
  );
}
