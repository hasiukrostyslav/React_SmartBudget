import clsx from 'clsx';

interface CopyrightProps {
  size?: 'sm' | 'md';
}

export default function Copyright({ size = 'md' }: CopyrightProps) {
  const year = new Date().getFullYear();

  return (
    <p
      className={clsx('text-muted text-xs', size === 'sm' ? '' : 'xl:text-sm')}
    >
      &copy; {year} SmartBudget
    </p>
  );
}
