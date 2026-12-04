import IconButton from './IconButton';

export default function NotificationButton() {
  return (
    <IconButton
      size={16}
      iconName="message"
      label="Notifications (coming soon)"
      disabled
      shape="round"
      variant="solid"
    />
  );
}
