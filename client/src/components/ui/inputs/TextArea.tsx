import clsx from 'clsx';

import { INPUT_STYLES } from '@/lib/constants/styles';

interface TextAreaProps {
  name: string;
  placeholder?: string;
  ref?: React.Ref<HTMLTextAreaElement>;
  size?: keyof typeof INPUT_STYLES.SIZES;
}

export default function TextArea({
  name,
  placeholder,
  size = 'lg',
  ...props
}: TextAreaProps) {
  const { SIZES } = INPUT_STYLES;

  return (
    <textarea
      {...props}
      name={name}
      placeholder={placeholder}
      className={clsx(
        'outline-input text-heading dark:bg-dark-input bg-card w-full border',
        'border-line-strong dark:border-dark-line dark:text-dark-heading',
        'hover:border-muted dark:hover:border-dark-line-strong',
        'placeholder:text-placeholder dark:placeholder:text-dark-placeholder',
        'aria-invalid:border-danger-text dark:aria-invalid:border-dark-danger-text aria-invalid:border-[1.5px]',
        'disabled:border-line disabled:bg-subtle disabled:text-placeholder disabled:cursor-not-allowed',
        'dark:disabled:border-dark-hover dark:disabled:bg-dark-card dark:disabled:text-dark-placeholder',
        'resize-none',
        SIZES[size],
      )}
    ></textarea>
  );
}
