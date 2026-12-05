import clsx from 'clsx';

import { useAuth } from '@/hooks/useAuth';
import { useMenu } from '@/hooks/useMenu';

import Clock from '../ui/atomic/Clock';
import PageHeading from '../ui/atomic/PageHeading';
import ChatButton from '../ui/buttons/ChatButton';
import NotificationButton from '../ui/buttons/NotificationButton';
import ThemeButton from '../ui/buttons/ThemeButton';
import UserMenu from '../ui/user/UserMenu';
import UserMenuButton from '../ui/user/UserMenuButton';

export default function Header() {
  const { menuRef, isMenuOpened, handleToggleOpened } = useMenu();
  const { session } = useAuth();
  const userName = session?.user?.name ?? '';

  const abbreviation =
    userName.split(' ').length > 1
      ? userName
          ?.split(' ')
          .map((name, i, arr) =>
            i === 0 || i === arr.length - 1 ? name.at(0)?.toUpperCase() : '',
          )
          .join('')
      : userName.charAt(0).toUpperCase();

  return (
    <header
      className={clsx(
        'col-start-2 flex items-center justify-between border-b px-8 py-3',
        'bg-card dark:bg-dark-card border-line-card dark:border-dark-line',
      )}
    >
      <div className="flex items-center gap-4">
        <PageHeading />
        <Clock />
      </div>
      <div className="flex items-center gap-4">
        <ThemeButton />
        <div className="flex items-center gap-8">
          <div className="relative flex items-center gap-4">
            <ChatButton />
            <NotificationButton />
            <div className="bg-line-card dark:bg-dark-line absolute -right-4 h-2/3 w-px"></div>
          </div>

          <div className="relative" ref={menuRef}>
            <UserMenuButton
              onClick={handleToggleOpened}
              userName={userName}
              abbreviation={abbreviation}
            />
            <UserMenu
              userName={userName}
              abbreviation={abbreviation}
              isMenuOpened={isMenuOpened}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
