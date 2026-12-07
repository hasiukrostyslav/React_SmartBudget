import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import LoginForm from '@/components/features/auth/LoginForm';

export default function LoginPage() {
  return (
    <AuthFormContainer type="LOGIN">
      <title>Sign In | SmartBudget</title>
      <LoginForm />
    </AuthFormContainer>
  );
}
