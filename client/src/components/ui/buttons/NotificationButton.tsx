import clsx from 'clsx';

import IconButton from './IconButton';

export default function NotificationButton() {
  return (
    <div className="relative">
      <IconButton
        size="lg"
        icon="message"
        label="Notifications (coming soon)"
        shape="round"
        variant="ghost"
      />
      <span
        className={clsx(
          'absolute top-2 right-2.5 h-2.5 w-2.5 rounded-full',
          'bg-danger border-primary-soft border',
        )}
      ></span>
    </div>
  );
}
