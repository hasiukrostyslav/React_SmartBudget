import { ROUTES } from './routes';

export const METADATA_TEXT = {
  GLOBAL: 'Welcome | SmartBudget',
  FORGOT_PASSWORD: 'Forgot Password | SmartBudget',
  SIGN_IN: 'Sign In | SmartBudget',
  SIGN_UP: 'Sign Up | SmartBudget',
  NOT_FOUND_PAGE: 'Page not Found | SmartBudget',
  ERROR: 'Something went wrong | SmartBudget',
} as const;

export const AUTH_TEXT = {
  LOGIN: {
    header: 'Welcome back',
    description: 'Sign in to your SmartBudget account.',
    cta: {
      prompt: "Don't have an account?",
      label: 'Create account',
      href: ROUTES.SIGN_UP,
    },
  },
  REGISTER: {
    header: 'Create an account',
    description: 'Start tracking your money in minutes.',
    cta: {
      prompt: 'Already have an account?',
      label: 'Sign In',
      href: ROUTES.LOGIN,
    },
  },
  RESET: {
    header: 'Reset your password',
    description:
      'Enter the email you signed up with and we’ll send you a link to set a new password.',
    cta: {
      prompt: 'Remembered it?',
      label: 'Sign In',
      href: ROUTES.LOGIN,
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

export const EMPTY_STATE_TEXT = {
  TRANSACTIONS: {
    header: 'No transactions yet',
    description: 'Add your first transaction or import a CSV from your bank.',
    cta: {
      primaryLabel: 'Add transaction',
      secondaryLabel: 'Import CSV',
    },
    noFilterResults: {
      header: 'No transactions match your filters',
      description:
        'No transactions match your search or filters. Try different keywords, or clear filters to see all transactions.',
    },
  },
  PAYMENTS: {
    header: 'No payments yet',
    description: 'Pay bills and send money. Your payments will show up here.',
    cta: {
      primaryLabel: 'Make a payment',
      secondaryLabel: 'Add a bill',
    },
    noFilterResults: {
      header: 'No payments match your filters',
      description:
        'No payments match your search or filters. Try different keywords, or clear filters to see all payments.',
    },
  },
  CARDS: {
    header: 'No cards yet',
    description: 'Add a card to track its balance and spending in one place.',
    cta: {
      primaryLabel: 'Add a card',
    },
  },
  SAVINGS: {
    header: 'No savings goals yet',
    description: 'Create a goal and we’ll show how much to save each month.',
    cta: {
      primaryLabel: 'Create a goal',
    },
  },
  LOANS: {
    header: 'You have no loans',
    description:
      'You don’t owe anything. Planning something big? Check what a loan would cost.',
    cta: {
      primaryLabel: 'Calculate a loan',
    },
  },
  DEPOSITS: {
    header: 'No deposits yet',
    description: 'Open a deposit and watch your interest grow.',
    cta: {
      primaryLabel: 'Add a deposit',
    },
  },
  DASHBOARD: {
    header: 'Welcome to SmartBudget',
    description: 'Add an account to see your balance, budget and goals here.',
    cta: {
      primaryLabel: 'Add your first account',
      secondaryLabel: 'Add transaction',
    },
  },
} as const;
