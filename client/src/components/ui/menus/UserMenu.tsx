import { useAuth } from '@/hooks/useAuth';

import SignOutForm from '../../forms/SignOutForm';

export default function UserMenu() {
  const { session } = useAuth();
  const userName = session?.user?.name;

  return (
    <div className="ml-auto flex items-center">
      <div className="mr-6 flex items-center gap-2">
        <span>{userName}</span>
      </div>
      <SignOutForm />
    </div>
  );
}
