import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import ForgotPasswordForm from '@/components/features/auth/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AuthFormContainer type="reset">
      <title>Forgot Password | SmartBudget</title>

      <ForgotPasswordForm />
    </AuthFormContainer>
  );
}
