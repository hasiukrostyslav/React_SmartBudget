import IconButton from './IconButton';

export default function ChatButton() {
  return (
    <IconButton
      size={16}
      iconName="chat"
      // Placeholder until chat exists: disabled so it doesn't pose as a
      // working control.
      label="Messages (coming soon)"
      disabled
      shape="round"
      variant="solid"
    />
  );
}
