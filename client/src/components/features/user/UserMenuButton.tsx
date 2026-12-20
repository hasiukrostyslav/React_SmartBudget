import clsx from 'clsx';

import UserAvatar from './UserAvatar';

interface UserMenuButtonProps {
  userName: string;
  abbreviation: string;
  onClick: () => void;
}

export default function UserMenuButton({
  userName,
  abbreviation,
  onClick,
}: UserMenuButtonProps) {
  return (
    <div>
      <button
        onClick={onClick}
        className={clsx(
          'outline-input flex items-center gap-2 px-1 py-1 lg:px-3',
          'border-line-card dark:border-dark-line rounded-4xl border',
        )}
      >
        <h4 className="hidden text-sm font-semibold lg:block">{userName}</h4>
        <UserAvatar abbreviation={abbreviation} size="sm" />
      </button>
    </div>
  );
}
