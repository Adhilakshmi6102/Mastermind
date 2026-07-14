export function FormStep({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-6">
      <legend className="mb-6">
        <span className="font-serif text-2xl text-white sm:text-3xl">
          {title}
        </span>
        {description ? (
          <p className="mt-2 max-w-xl text-sm text-muted">{description}</p>
        ) : null}
      </legend>
      {children}
    </fieldset>
  );
}
