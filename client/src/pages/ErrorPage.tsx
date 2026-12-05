import { Link } from 'react-router';

import ThemeToggle from '@/components/ui/controls/ThemeToggle';
import ErrorState from '@/components/ui/feedback/ErrorState';
import Logo from '@/components/ui/logos/Logo';

// Full-page fallback for a crash outside the dashboard content area.
export default function ErrorPage() {
  return (
    <section className="relative flex h-dvh items-center justify-center">
      <Link to="/dashboard">
        <Logo type="lg" className="absolute top-2.5 left-6.5 h-10" />
      </Link>
      <ErrorState type="server" page="outer" withReload />
      <ThemeToggle className="absolute right-10 bottom-5" />
    </section>
  );
}
