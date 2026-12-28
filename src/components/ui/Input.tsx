import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export default function Input({
  id,
  label,
  error,
  className = "",
  required,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-error"> *</span>}
      </label>

      <input
        {...props}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : props["aria-describedby"]}
        className={`min-h-11 w-full rounded-lg border bg-white px-4 py-3
          text-sm placeholder:text-muted
          ${error ? "border-error" : "border-border"} ${className}`}
      />

      {error && (
        <p id={`${id}-error`} className="text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}