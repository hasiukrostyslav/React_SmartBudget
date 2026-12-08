import { METADATA_TEXT } from '@/lib/constants/text';

import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import SignUpForm from '@/components/features/auth/SignUpForm';

export default function SignUpPage() {
  return (
    <AuthFormContainer type="REGISTER">
      <title>{METADATA_TEXT.SIGN_UP}</title>
      <SignUpForm />
    </AuthFormContainer>
  );
}
