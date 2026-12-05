import clsx from 'clsx';

interface InlineButtonProps {
  label: string;
  size?: 'sm' | 'md';
}

export default function InlineButton({
  label,
  size = 'md',
}: InlineButtonProps) {
  return (
    <button
      className={clsx(
        'text-muted hover:text-dark-muted outline-round-sm text-xs underline',
        size === 'sm' ? '' : 'xl:text-sm',
      )}
    >
      {label}
    </button>
  );
}
