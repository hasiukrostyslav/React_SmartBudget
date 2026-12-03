import clsx from 'clsx';

import Clock from '../ui/atomic/Clock';
import PageHeading from '../ui/atomic/PageHeading';
import ChatButton from '../ui/buttons/ChatButton';
import NotificationButton from '../ui/buttons/NotificationButton';
import ThemeButton from '../ui/buttons/ThemeButton';
import UserMenu from '../ui/menus/UserMenu';

export default function Header() {
  return (
    <header
      className={clsx(
        'col-start-2 flex items-center justify-between border-b px-6 py-3',
        'bg-card dark:bg-dark-card border-line-card dark:border-dark-line',
      )}
    >
      <div className="flex items-center gap-3">
        <PageHeading />
        <Clock />
      </div>
      <div className="flex items-center gap-3">
        <ThemeButton />
        <div className="flex items-center gap-3">
          <ChatButton />
          <NotificationButton />
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
