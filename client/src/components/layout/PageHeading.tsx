import { useLocation } from 'react-router';

export default function PageHeading() {
  const location = useLocation();
  const heading = location.pathname.split('/').at(-1);

  return (
    <h2 className="text-xl font-bold">
      {heading ? heading[0].toUpperCase() + heading.slice(1) : ''}
    </h2>
  );
}
