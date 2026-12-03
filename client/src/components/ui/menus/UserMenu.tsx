import { useNavigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';

import SignOutForm from '../../forms/SignOutForm';
import ButtonIcon from '../buttons/ButtonIcon';

export default function UserMenu() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const userName = session?.user?.name;

  return (
    <div className="ml-auto flex items-center">
      <div className="mr-6 flex items-center gap-2">
        <span>{userName}</span>
        <ButtonIcon
          size={16}
          iconName="user"
          label="Profile"
          onClick={() => navigate('/profile')}
          shape="round"
          variant="outline"
        />
      </div>
      <SignOutForm />
    </div>
  );
}
