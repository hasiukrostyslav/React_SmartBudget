import { Link } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { METADATA_TEXT } from '@/lib/constants/text';

import Button from '@/components/ui/buttons/Button';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Logo from '@/components/ui/logos/Logo';

const BUTTON_LABEL = {
  TRY_AGAIN: 'Try again',
  GO_TO_DASHBOARD: 'Go to dashboard',
};

export default function ErrorPage() {
  return (
    <section className="flex h-dvh flex-col items-center p-4">
      <title>{METADATA_TEXT.ERROR}</title>
      <Link className="outline-round-sm self-start" to={ROUTES.DASHBOARD}>
        <Logo type="logo" className="h-8" />
      </Link>
      <div className="flex h-full items-center">
        <ErrorState type="SERVER_ERROR">
          <Button
            size="lg"
            variant="primary"
            onClick={() => window.location.reload()}
          >
            {BUTTON_LABEL.TRY_AGAIN}
          </Button>
          <Button size="lg" variant="secondary" href={ROUTES.DASHBOARD}>
            {BUTTON_LABEL.GO_TO_DASHBOARD}
          </Button>
        </ErrorState>
      </div>
    </section>
  );
}
