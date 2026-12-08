import { METADATA_TEXT } from '@/lib/constants/text';

import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import LoginForm from '@/components/features/auth/LoginForm';

export default function LoginPage() {
  return (
    <AuthFormContainer type="LOGIN">
      <title>{METADATA_TEXT.SIGN_IN}</title>
      <LoginForm />
    </AuthFormContainer>
  );
}
