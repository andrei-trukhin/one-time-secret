'use client'

import React, { useId } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id: providedId, ...props }, ref) => {
    const generatedId = useId();
    const [id, setId] = React.useState<string | undefined>(providedId);

    React.useEffect(() => {
      if (!providedId) {
        setId(generatedId);
      }
    }, [generatedId, providedId]);

    const errorId = id ? `${id}-error` : undefined;
    const helperId = id ? `${id}-helper` : undefined;

    const hasError = Boolean(error);
    const hasHelperText = Boolean(helperText);

    const describedBy = [
      hasError ? errorId : null,
      hasHelperText ? helperId : null,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            {label}
          </label>
        )}
        <input
          {...props}
          ref={ref}
          id={id}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={describedBy || undefined}
          className={`
            flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm 
            ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium 
            placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 
            focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed 
            disabled:opacity-50 dark:border-zinc-800 dark:bg-black dark:ring-offset-zinc-950 
            dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300
            ${hasError ? 'border-red-500 focus-visible:ring-red-500 dark:border-red-900 dark:focus-visible:ring-red-900' : ''}
            ${className}
          `}
        />
        {hasHelperText && !hasError && (
          <p
            id={helperId}
            className="text-xs text-zinc-500 dark:text-zinc-400"
          >
            {helperText}
          </p>
        )}
        {hasError && (
          <p
            id={errorId}
            className="text-xs font-medium text-red-500 dark:text-red-900"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
