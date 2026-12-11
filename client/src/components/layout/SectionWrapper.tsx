import { clsx } from 'clsx';

interface SectionWrapperProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
}

export default function SectionWrapper({
  children,
  className,
  id,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={clsx(
        'row-span-full flex h-full flex-col items-center justify-center',
        'bg-card dark:bg-dark-card p-6',
        'border-line-card dark:border-dark-line rounded-xl border',
        className,
      )}
    >
      {children}
    </section>
  );
}
