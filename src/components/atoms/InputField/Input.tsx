'use client';

import React from 'react';
import {Eye, EyeOff} from 'lucide-react';
import {cn} from '../utils/cn';
import {borderTokens, colorTokens, gapTokens, spacingTokens} from '../tokens';
import {Text} from '../Text/Text';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputNecessity = 'required' | 'optional';

export interface InputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement> &
      React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'size'
  > {
  label?: string;
  description?: string;
  hint?: string;
  error?: string;
  necessity?: InputNecessity;
  size?: InputSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
  rows?: number;
  typeToggle?: boolean;
  ref?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
}

const inputSizeClasses: Record<InputSize, string> = {
  sm: cn(spacingTokens.input.sm, 'text-xs'),
  md: cn(spacingTokens.input.md, 'text-sm'),
  lg: cn(spacingTokens.input.lg, 'text-md'),
};

export const Input = ({
  id,
  label,
  description,
  hint,
  error,
  necessity,
  size = 'md',
  leadingIcon,
  trailingIcon,
  fullWidth = true,
  rows,
  typeToggle,
  type,
  className,
  disabled,
  ref,
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const hintId = hint || error ? `${inputId}-hint` : undefined;
  const descriptionId = description ? `${inputId}-description` : undefined;

  const hasError = Boolean(error);
  const isRequired = necessity === 'required';
  const isTextarea = Boolean(rows);

  const showToggle = Boolean(typeToggle) && type === 'password' && !isTextarea;
  const effectiveType = showToggle ? (showPassword ? 'text' : 'password') : type;
  const hasTrailingSlot = !isTextarea && (trailingIcon || showToggle);

  return (
      <div className={cn(
          'flex flex-col',
          gapTokens.xs,
          fullWidth ? 'w-full' : 'inline-flex'
      )}>

      {label && (
          <div className={cn("flex flex-row items-baseline justify-between", gapTokens.sm)}>
          <label
            htmlFor={inputId}
            className={cn(
                'flex',
                'items-end',
                'uppercase',
                'italic',
              colorTokens.neutral.labelText,
              disabled && 'opacity-50',
            )}
          >
            <Text size={"tiny"}>{label}</Text>
            {necessity === 'required' && (
              <span
                aria-hidden="true"
                className={cn('ml-0.5', colorTokens.danger.text)}
                title="Required"
              >
                *
              </span>
            )}
          </label>
        </div>
      )}

      {description && (
          <Text
          id={descriptionId}
          size={"tiny"}
          className={cn(colorTokens.neutral.textMuted)}
        >
          {description}
          </Text>
      )}

      <div className={cn('relative flex items-start', isTextarea && 'items-stretch')}>
        {!isTextarea && leadingIcon && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-y-0 left-3 flex items-center',
              colorTokens.neutral.textSubtle,
            )}
          >
            {leadingIcon}
          </span>
        )}

        {isTextarea ? (
          <textarea
            id={inputId}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            disabled={disabled}
            rows={rows}
            aria-required={isRequired || undefined}
            aria-invalid={hasError || undefined}
            aria-describedby={
              [descriptionId, hintId].filter(Boolean).join(' ') || undefined
            }
            className={cn(
              'block transition-colors outline-none resize-none',
              colorTokens.neutral.surface,
              colorTokens.neutral.text,
              borderTokens.width,
              borderTokens.radius.sm,
              inputSizeClasses[size],
              fullWidth && 'w-full',
                'inset-shadow-[1px_1px_0px_rgba(0,0,0,0.1)]',
                'focus:inset-shadow-none focus:shadow-xs',
              !hasError && [
                'border-gray-300',
                  `focus:border-secondary-300 focus:ring-1 focus:ring-secondary-300`
              ],
              hasError && [
                'border-red-400',
                'focus:border-red-500 focus:ring-1 focus:ring-red-500',
              ],
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 disabled:dark:bg-gray-800',
              'placeholder:text-gray-400',
              className,
            )}
            {...props}
          />
        ) : (
          <input
            id={inputId}
            type={effectiveType}
            ref={ref as React.Ref<HTMLInputElement>}
            disabled={disabled}
            aria-required={isRequired || undefined}
            aria-invalid={hasError || undefined}
            aria-describedby={
              [descriptionId, hintId].filter(Boolean).join(' ') || undefined
            }
            className={cn(
              'block transition-colors outline-none',
              colorTokens.neutral.surface,
              colorTokens.neutral.text,
              borderTokens.width,
              borderTokens.radius.sm,
                'inset-shadow-[1px_1px_0px_rgba(0,0,0,0.1)]',
                'focus:inset-shadow-none focus:shadow-xs',
              inputSizeClasses[size],
              fullWidth && 'w-full',
              !hasError && [
                'border-gray-300',
                `focus:border-secondary-300 focus:ring-1 focus:ring-secondary-300`
              ],
              hasError && [
                'border-red-300',
                'focus:border-red-400 focus:ring-1 focus:ring-red-400',
              ],
              leadingIcon && 'pl-9',
              hasTrailingSlot && 'pr-9',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 disabled:dark:bg-gray-800',
              'placeholder:text-gray-400',
              className,
            )}
            {...props}
          />
        )}

        {!isTextarea && trailingIcon && !showToggle && (
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-y-0 right-3 flex items-center',
              colorTokens.neutral.textSubtle,
            )}
          >
            {trailingIcon}
          </span>
        )}

        {showToggle && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((prev) => !prev)}
            className={cn(
              'absolute inset-y-0 right-3 flex items-center',
              colorTokens.neutral.textSubtle,
              colorTokens.neutral.interactiveBgHover,
              'rounded p-0.5 transition-colors',
            )}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {(hint || error) && (
          <Text
          id={hintId}
          role={hasError ? 'alert' : undefined}
          size={"tiny"}
          className={cn(
            hasError ? colorTokens.danger.text : colorTokens.neutral.textMuted,
          )}
        >
          {error ?? hint}
          </Text>
      )}
    </div>
  );
};

Input.displayName = 'Input';
