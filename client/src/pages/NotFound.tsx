import { Link, useNavigate } from 'react-router';

import { ROUTES } from '@/lib/constants/routes';
import { METADATA_TEXT } from '@/lib/constants/text';

import Button from '@/components/ui/buttons/Button';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Logo from '@/components/ui/logos/Logo';

const BUTTON_LABEL = {
  GO_TO_DASHBOARD: 'Go to dashboard',
  GO_BACK: 'Go Back',
};

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="flex h-dvh flex-col items-center p-4">
      <title>{METADATA_TEXT.NOT_FOUND_PAGE}</title>
      <Link className="outline-round-sm self-start" to={ROUTES.DASHBOARD}>
        <Logo type="logo" className="h-8" />
      </Link>
      <div className="flex h-full items-center">
        <ErrorState type="NOT_FOUND">
          <Button size="lg" variant="primary" href={ROUTES.DASHBOARD}>
            {BUTTON_LABEL.GO_TO_DASHBOARD}
          </Button>
          <Button size="lg" variant="secondary" onClick={() => navigate(-1)}>
            {BUTTON_LABEL.GO_BACK}
          </Button>
        </ErrorState>
      </div>
    </section>
  );
}
