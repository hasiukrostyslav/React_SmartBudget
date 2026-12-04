import { useSignOut } from '@/hooks/useSignOut';

import IconButton from '../ui/buttons/IconButton';

export default function SignOutForm() {
  const { signOut } = useSignOut();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    signOut();
  };

  return (
    <form onSubmit={onSubmit}>
      <IconButton
        size={18}
        iconName="log-out"
        label="Sign out"
        shape="square"
        variant="ghost"
        type="submit"
      />
    </form>
  );
}
