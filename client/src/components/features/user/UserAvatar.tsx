import clsx from 'clsx';

interface UserAvatarProps {
  abbreviation: string;
  size: keyof typeof SIZES;
}

const SIZES = {
  sm: 'p-2 text-xs',
  md: 'sm:p-2.5 p-3 text-base sm:text-sm ',
} as const;

export default function UserAvatar({ abbreviation, size }: UserAvatarProps) {
  return (
    <span
      className={clsx(
        'bg-primary-light text-primary-hover rounded-full font-bold',
        'dark:text-primary-light dark:bg-primary-hover',
        SIZES[size],
      )}
    >
      {abbreviation}
    </span>
  );
}
