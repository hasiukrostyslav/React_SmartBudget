import { Link } from 'react-router';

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
      <Link className="outline-round-md self-start" to="/dashboard">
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
          <Button size="lg" variant="secondary" href="/dashboard">
            {BUTTON_LABEL.GO_TO_DASHBOARD}
          </Button>
        </ErrorState>
      </div>
    </section>
  );
}
