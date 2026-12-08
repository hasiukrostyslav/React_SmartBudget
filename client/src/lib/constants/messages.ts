export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized. Please sign in!',
  SOMETHING_WENT_WRONG: 'Something went wrong',
  auth: {
    INVALID_CREDENTIALS: 'Invalid credentials',
    EMAIL_EXISTS: 'An account with this email already exists.',
    INVALID_EMAIL_OR_PASSWORD: 'Invalid email or password!',
  },
  transaction: {
    FETCH_MANY: 'Failed to fetch transactions',
    FETCH_ONE: 'Failed to fetch transaction',
    NOT_FOUND: 'Transaction not found',
    CREATE: 'Failed to create transaction',
    UPDATE: 'Failed to update transaction',
    UPDATE_STATUS: 'Failed to update transaction status',
    UPDATE_CATEGORY: 'Failed to update transaction category',
    DELETE: 'Failed to delete transaction',
    DELETE_MANY: 'Failed to delete transactions',
  },
} as const;

export const INPUT_PLACEHOLDER = {
  email: 'you@example.com',
  password: 'Your password',
  name: 'Alex Smith',
  search: 'Search',
} as const;
