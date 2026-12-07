import clsx from 'clsx';

import { ERROR_TEXT } from '@/lib/constants/text';
import { useTheme } from '@/hooks/useTheme';

interface ErrorProps {
  type: keyof typeof ERROR_TEXT;
  children: React.ReactNode;
}

export default function ErrorState({ type, children }: ErrorProps) {
  const { theme } = useTheme();

  const { header, description } = ERROR_TEXT[type];

  return (
    <figure className={clsx('flex flex-col items-center justify-center')}>
      <img
        className="h-45"
        alt="Error"
        src={`error/${type}-${theme}.png`}
        loading="eager"
      />
      <figcaption className="mt-6 mb-7 text-center">
        <h2 className="mb-4 text-3xl font-extrabold">{header}</h2>
        <p className="text-muted dark:text-dark-muted">{description}</p>
      </figcaption>
      <div className="flex items-center gap-6">{children}</div>
    </figure>
  );
}
