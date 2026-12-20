import { clsx } from 'clsx';
import { Link } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { AUTH_TEXT } from '@/lib/constants/text';
import { useModal } from '@/hooks/useModal';

import Button from '@/components/ui/buttons/Button';
import InlineButton from '@/components/ui/buttons/InlineButton';
import ThemeToggle from '@/components/ui/controls/ThemeToggle';
import Icon from '@/components/ui/icons/Icon';
import Logo from '@/components/ui/logos/Logo';
import Copyright from '@/components/ui/typography/Copyright';

import LegalModal from '../legal/LegalModal';

interface AuthFormProps {
  children: React.ReactNode;
  type: keyof typeof AUTH_TEXT;
}

export default function AuthFormContainer({ children, type }: AuthFormProps) {
  const { modalRef, isOpen, handleClose, handleOpen } = useModal();
  const { header, description, cta } = AUTH_TEXT[type];

  return (
    <section
      className={clsx(
        'landscape-phone:w-full relative flex w-full flex-col items-center justify-between sm:w-1/2',
        'bg-card dark:bg-dark-page px-10 py-7 xl:px-12 xl:py-9',
      )}
    >
      <div className="landscape-phone:w-full flex w-full items-center justify-between sm:w-auto sm:self-end">
        <div className="landscape-phone:block max-w-40 sm:hidden">
          <Logo type="logo" />
        </div>

        <div className="flex items-center gap-2">
          <span
            className={clsx(
              'hidden text-xs sm:block md:text-sm',
              'text-placeholder dark:text-dark-placeholder',
            )}
          >
            {cta.prompt}
          </span>
          <Button variant="secondary" size="md" href={cta.href}>
            {cta.label}
          </Button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-6 lg:w-2/3">
        {type === 'RESET' && (
          <div className="flex flex-col items-start gap-3">
            <Link
              className={clsx(
                'hover:text-placeholder text-dark-placeholder font-semibold',
                'flex items-center gap-2 text-sm',
              )}
              to={ROUTES.LOGIN}
            >
              <Icon name="chevron-left" size={20} />
              Back to sign in
            </Link>
            <span className="bg-primary-light dark:bg-dark-selected rounded-xl p-3">
              <Icon name="key" className="text-primary" />
            </span>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <h2
            className={clsx(
              'text-heading dark:text-dark-heading font-extrabold',
              'landscape-phone:text-2xl text-2xl md:text-3xl',
            )}
          >
            {header}
          </h2>
          <p className="text-muted dark:text-dark-muted text-sm md:text-base">
            {description}
          </p>
        </div>
        {children}
      </div>

      <div className="landscape-phone:mt-4 flex flex-col items-center justify-center gap-3 sm:gap-2">
        <Copyright />
        <div className="flex gap-6">
          <InlineButton onClick={handleOpen} label="Privacy Policy" />
          <InlineButton onClick={handleOpen} label="Terms and Conditions" />
          <LegalModal ref={modalRef} />
        </div>
        <ThemeToggle />
      </div>
    </section>
  );
}
