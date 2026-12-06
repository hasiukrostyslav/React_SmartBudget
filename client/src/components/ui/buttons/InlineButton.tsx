import clsx from 'clsx';

interface InlineButtonProps {
  label: string;
  size?: 'sm' | 'md';
  onClick: () => void;
}

export default function InlineButton({
  label,
  size = 'md',
  onClick,
}: InlineButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'text-muted hover:text-dark-muted outline-round-sm text-xs underline',
        size === 'sm' ? '' : 'xl:text-sm',
      )}
    >
      {label}
    </button>
  );
}
