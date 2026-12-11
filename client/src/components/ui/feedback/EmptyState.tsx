import clsx from 'clsx';

import type { EMPTY_STATE_TEXT } from '@/lib/constants/text';
import { useTheme } from '@/hooks/useTheme';

import SectionWrapper from '@/components/layout/SectionWrapper';

interface EmptyStateProps {
  page: keyof typeof EMPTY_STATE_TEXT;
  header: string;
  description: string;
  children?: React.ReactNode;
}

export default function EmptyState({
  page,
  header,
  description,
  children,
}: EmptyStateProps) {
  const { theme } = useTheme();

  return (
    <SectionWrapper>
      <figure className={clsx('flex flex-col items-center justify-center')}>
        <img
          className="h-42"
          alt="Error"
          src={`empty-state/EMPTY-${page}-${theme}.png`}
          loading="eager"
        />
        <figcaption className="mt-6 mb-7 text-center">
          <h2 className="mb-4 text-2xl font-bold">{header}</h2>
          <p className="text-muted dark:text-dark-muted">{description}</p>
        </figcaption>
        <div className="flex w-full flex-col items-center gap-6 sm:w-auto sm:flex-row">
          {children}
        </div>
      </figure>
    </SectionWrapper>
  );
}
