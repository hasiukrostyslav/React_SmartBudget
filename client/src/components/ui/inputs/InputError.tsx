export default function InputError({
  id,
  message,
}: {
  id?: string;
  message: string | undefined;
}) {
  return (
    <span
      id={id}
      role="alert"
      className="text-danger-text dark:text-dark-danger-text absolute -bottom-5 text-xs"
    >
      {message}
    </span>
  );
}
