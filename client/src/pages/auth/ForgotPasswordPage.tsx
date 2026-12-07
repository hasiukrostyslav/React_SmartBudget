import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import ForgotPasswordForm from '@/components/features/auth/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AuthFormContainer type="RESET">
      <title>Forgot Password | SmartBudget</title>

      <ForgotPasswordForm />
    </AuthFormContainer>
  );
}
