import ButtonIcon from './ButtonIcon';

export default function NotificationButton() {
  return (
    <ButtonIcon
      size={16}
      iconName="message"
      label="Notifications (coming soon)"
      disabled
      shape="round"
      variant="solid"
    />
  );
}
