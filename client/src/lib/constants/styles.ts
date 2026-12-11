export const BUTTON_STYLES = {
  VARIANTS: {
    primary: `bg-primary border-primary text-card shadow-glow 
  hover:border-primary-hover hover:bg-primary-hover  
  disabled:bg-line disabled:border-line disabled:text-muted disabled:shadow-none
  dark:shadow-none dark:disabled:bg-dark-hover dark:disabled:text-dark-placeholder
  dark:disabled:border-dark-hover`,
    secondary: `border-line bg-card text-body font-semibold
  hover:border-placeholder hover:bg-subtle
  disabled:border-line disabled:bg-subtle disabled:text-placeholder 
  dark:border-dark-line dark:bg-transparent dark:text-dark-heading dark:hover:bg-dark-hover 
  dark:disabled:border-dark-hover dark:disabled:bg-transparent dark:disabled:text-dark-placeholder`,
    soft: `bg-primary-soft border-primary-soft text-primary hover:bg-primary-light 
  disabled:bg-hover disabled:text-placeholder dark:bg-dark-hover dark:border-dark-hover  
  dark:text-dark-link dark:hover:bg-dark-selected dark:disabled:bg-dark-hover 
  dark:disabled:text-dark-placeholder`,
    ghost: `bg-transparent border-transparent text-secondary hover:bg-hover hover:text-heading 
  disabled:bg-transparent disabled:text-placeholder dark:text-dark-muted 
  dark:hover:bg-dark-hover dark:hover:text-dark-heading dark:disabled:bg-transparent 
  dark:disabled:text-dark-placeholder`,
    danger: `bg-danger border-danger text-white hover:bg-danger-text disabled:bg-line 
  disabled:text-muted dark:disabled:bg-dark-hover dark:disabled:border-dark-hover 
  dark:disabled:text-dark-placeholder disabled:border-line`,
    dangerOutline: `border-danger-border bg-card text-danger-text hover:bg-danger-panel 
  disabled:border-line disabled:bg-subtle disabled:text-placeholder 
  dark:border-dark-danger-bg dark:bg-dark-danger-bg dark:text-dark-danger-text 
  dark:hover:border-dark-danger-text dark:disabled:border-dark-hover 
  dark:disabled:bg-dark-card dark:disabled:text-dark-placeholder dark:hover:bg-dark-danger-bg`,
  },
  SIZES: {
    sm: 'px-3 py-1.75 text-sm leading-5 rounded-lg',
    md: 'px-4 py-2.25 text-sm rounded-xl',
    lg: 'px-5.5 py-2.5 text-base leading-6 rounded-xl',
    form: 'w-full px-6 py-3.25 text-base leading-6 rounded-xl font-bold',
    cta: 'w-full sm:w-auto px-6 py-3.25 sm:px-4 sm:py-2.25 text-base sm:text-sm rounded-xl',
  },
  ICON_SIZES: {
    sm: 16,
    md: 18,
    lg: 20,
    form: 24,
    cta: 20,
  },
} as const;

export const INPUT_STYLES = {
  SIZES: {
    sm: 'px-3.5 py-2.25 text-sm rounded-lg',
    md: 'px-3.5 py-2.5 text-sm leading-6 rounded-xl',
    lg: 'px-3.5 py-3 text-base leading-6 rounded-xl',
  },
  ICON_SIZES: {
    sm: 16,
    md: 18,
    lg: 18,
  },
} as const;
