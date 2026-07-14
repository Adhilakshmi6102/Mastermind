import { cn } from "@/lib/utils";

export function FormField({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-white">
        {label}
        {required ? <span className="text-gold"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-xs text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const fieldClass = cn(
  "w-full rounded-xl border border-white/15 bg-deep-black px-4 py-3 text-sm text-white",
  "placeholder:text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold",
  "aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-400",
);
