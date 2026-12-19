import clsx from 'clsx';

import { useAuth } from '@/hooks/useAuth';
import { useMenu } from '@/hooks/useMenu';

import UserMenu from '../features/user/UserMenu';
import UserMenuButton from '../features/user/UserMenuButton';
import ChatButton from '../ui/buttons/ChatButton';
import IconButton from '../ui/buttons/IconButton';
import NotificationButton from '../ui/buttons/NotificationButton';
import ThemeToggle from '../ui/controls/ThemeToggle';
import Clock from './Clock';
import PageHeading from './PageHeading';

interface HeaderProps {
  onOpenSidebar: () => void;
}

export default function Header({ onOpenSidebar }: HeaderProps) {
  const {
    menuRef: userMenuRef,
    isMenuOpened: isUserMenuOpened,
    handleToggleOpened: handleToggleOpenedUserMenu,
    handleClose: handleCLoseUserMenu,
  } = useMenu();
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
        'flex items-center justify-between border-b px-6 py-3 sm:col-start-2',
        'bg-card dark:bg-dark-card border-line-card dark:border-dark-line',
      )}
    >
      <div className="flex items-center gap-4">
        <div className="block sm:hidden">
          <IconButton
            icon="menu"
            label="Navigation menu"
            shape="square"
            size="sm"
            variant="secondary"
            className="block sm:hidden"
            onClick={onOpenSidebar}
          />
        </div>
        <PageHeading />
        <Clock />
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:block">
          <ThemeToggle />
        </div>
        <div className="flex items-center gap-2 sm:gap-8">
          <div className="relative flex items-center gap-2 sm:gap-4">
            <ChatButton />
            <NotificationButton />
            <div className="bg-line-card dark:bg-dark-line absolute -right-4 hidden h-2/3 w-px sm:block"></div>
          </div>

          <div className="sm:relative" ref={userMenuRef}>
            <UserMenuButton
              onClick={handleToggleOpenedUserMenu}
              userName={userName}
              abbreviation={abbreviation}
            />
            <UserMenu
              userName={userName}
              abbreviation={abbreviation}
              isMenuOpened={isUserMenuOpened}
              onClose={handleCLoseUserMenu}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
