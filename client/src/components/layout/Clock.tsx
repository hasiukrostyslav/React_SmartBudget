import { useEffect, useState } from 'react';

export default function Clock() {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);

  const formattedTime = new Intl.DateTimeFormat('uk', {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).format(date);

  return (
    <div className="text-dark-placeholder hidden gap-2 text-sm sm:flex">
      <span>{formattedDate}</span>
      <span>{formattedTime}</span>
    </div>
  );
}
