import AuthFormContainer from '@/components/features/auth/AuthFormContainer';
import SignUpForm from '@/components/features/auth/SignUpForm';

export default function SignUpPage() {
  return (
    <AuthFormContainer type="REGISTER">
      <title>Sign Up | SmartBudget</title>
      <SignUpForm />
    </AuthFormContainer>
  );
}
