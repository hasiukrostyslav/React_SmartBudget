import { METADATA_TEXT } from '@/lib/constants/text';

import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import ForgotPasswordForm from '@/components/features/auth/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AuthFormContainer type="RESET">
      <title>{METADATA_TEXT.FORGOT_PASSWORD}</title>

      <ForgotPasswordForm />
    </AuthFormContainer>
  );
}
