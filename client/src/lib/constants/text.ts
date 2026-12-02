export const AUTH_TEXT = {
  login: {
    header: 'Welcome back',
    description: 'Sign in to your SmartBudget account.',
    cta: {
      prompt: "Don't have an account?",
      label: 'Create account',
      href: '/auth/signup',
    },
  },
  register: {
    header: 'Create an account',
    description: 'Start tracking your money in minutes.',
    cta: {
      prompt: 'Already have an account?',
      label: 'Sign In',
      href: '/auth/login',
    },
  },
  reset: {
    header: 'Reset your password',
    description:
      'Enter the email you signed up with and we’ll send you a link to set a new password.',
    cta: {
      prompt: 'Remembered it?',
      label: 'Sign In',
      href: '/auth/login',
    },
  },
} as const;
