export const AUTH_TEXT = {
  LOGIN: {
    header: 'Welcome back',
    description: 'Sign in to your SmartBudget account.',
    cta: {
      prompt: "Don't have an account?",
      label: 'Create account',
      href: '/auth/signup',
    },
  },
  REGISTER: {
    header: 'Create an account',
    description: 'Start tracking your money in minutes.',
    cta: {
      prompt: 'Already have an account?',
      label: 'Sign In',
      href: '/auth/login',
    },
  },
  RESET: {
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

export const ERROR_TEXT = {
  NOT_FOUND: {
    header: 'Page not found',
    description:
      "The page you're looking for doesn't exist or may have been moved.",
  },
  SERVER_ERROR: {
    header: 'Something went wrong',
    description: 'We couldn’t load this page. Please try again in a moment.',
  },
} as const;
