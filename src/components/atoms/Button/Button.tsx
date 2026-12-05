import React from 'react';
import {cn} from '../utils/cn';
import {borderTokens, colorTokens, spacingTokens, typographyTokens} from '../tokens';

export type ButtonVariant = 'primary' |
    'inset-primary' |
    'secondary' |
    'inset-secondary' |
    'danger' |
    'inset-danger' |
    'success' |
    'ghost' |
    'outline' |
    'outline-primary' |
    'outline-secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
      colorTokens.primary.softBg,
      colorTokens.primary.softBgHover,
      colorTokens.primary.softBgActive,
      colorTokens.primary.softText,
      colorTokens.primary.solidBorder,
      colorTokens.primary.ring,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHoverPlain,
      colorTokens.primary.softShadow,
  ),
  "inset-primary": cn(
      colorTokens.primary.solidBg,
      colorTokens.primary.solidBgHover,
      colorTokens.primary.solidBgActive,
      colorTokens.primary.solidText,
      colorTokens.primary.solidBorder,
      colorTokens.primary.ring,
      borderTokens.width,
      'text-shadow-2xs',
      colorTokens.neutral.ringSoft,
      'shadow-none',
      colorTokens.neutral.insetShadow,
      colorTokens.neutral.insetShadowActive,
      colorTokens.neutral.insetShadowHover,
  ),
  secondary: cn(
      colorTokens.secondary.softBg,
      colorTokens.secondary.softBgHover,
      colorTokens.secondary.softBgActive,
      colorTokens.secondary.softText,
      colorTokens.secondary.solidBorder,
      colorTokens.secondary.ring,
      borderTokens.width,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
  "inset-secondary": cn(
      colorTokens.secondary.solidBg,
      colorTokens.secondary.solidBgHover,
      colorTokens.secondary.solidBgActive,
      colorTokens.secondary.solidText,
      colorTokens.secondary.solidBorder,
      colorTokens.secondary.ring,
      borderTokens.width,
      'text-shadow-2xs',
      colorTokens.neutral.ringSoft,
      'shadow-none dark:shadow-none',
      colorTokens.neutral.insetShadow,
      colorTokens.neutral.insetShadowActive,
      colorTokens.neutral.insetShadowHover,
  ),
  danger: cn(
    colorTokens.danger.solidBg,
    colorTokens.danger.solidBgHover,
    colorTokens.danger.solidBgActive,
    colorTokens.danger.solidText,
    colorTokens.danger.solidBorder,
    colorTokens.danger.ring,
    borderTokens.width,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
  "inset-danger": cn(
      colorTokens.danger.solidBg,
      colorTokens.danger.solidBgHover,
      colorTokens.danger.solidBgActive,
      colorTokens.danger.solidText,
      colorTokens.danger.solidBorder,
      colorTokens.danger.ring,
      borderTokens.width,
      'text-shadow-2xs',
      colorTokens.neutral.ringSoft,
      'shadow-none dark:shadow-none',
      colorTokens.neutral.insetShadow,
      colorTokens.neutral.insetShadowActive,
      colorTokens.neutral.insetShadowHover,
  ),
  success: cn(
    colorTokens.success.solidBg,
    colorTokens.success.solidBgHover,
    colorTokens.success.solidBgActive,
    colorTokens.success.solidText,
    colorTokens.success.solidBorder,
    colorTokens.success.ring,
    borderTokens.width,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
  ghost: cn(
    'bg-transparent border-transparent',
    colorTokens.neutral.interactiveText,
    colorTokens.neutral.interactiveBgHover,
    colorTokens.neutral.interactiveBgActive,
    colorTokens.neutral.interactiveRing,
    borderTokens.width,
      'ring-0',
      'shadow-none dark:shadow-none',
      colorTokens.neutral.insetShadowGhostHover,
      colorTokens.neutral.insetShadowGhostActive,
  ),
  outline: cn(
    colorTokens.primary.outlineBg,
      colorTokens.neutral.interactiveText,
      colorTokens.neutral.interactiveBgHover,
      colorTokens.neutral.interactiveBgActive,
      'ring-2',
      colorTokens.neutral.ringMedium,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
  "outline-primary": cn(
      colorTokens.primary.outlineBg,
      colorTokens.primary.outlineBgHover,
      colorTokens.primary.outlineText,
      colorTokens.primary.outlineBgActive,
      colorTokens.primary.ring,
      borderTokens.width,
      'ring-2',
      colorTokens.secondary.ringAccent,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
  "outline-secondary": cn(
      colorTokens.secondary.outlineBg,
      colorTokens.secondary.outlineBgHover,
      colorTokens.secondary.outlineText,
      colorTokens.secondary.outlineBgActive,
      colorTokens.secondary.ring,
      borderTokens.width,
      'ring-2',
      colorTokens.secondary.ringAccent,
      colorTokens.neutral.shadowHardActive,
      colorTokens.neutral.shadowHardHover,
  ),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: cn(spacingTokens.button.sm, 'text-xs gap-1.5'),
  md: cn(spacingTokens.button.md, 'text-sm gap-2'),
  lg: cn(spacingTokens.button.lg, 'text-sm gap-2'),
};

const spinnerSizeClass: Record<ButtonSize, string> = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-4 w-4',
};

function ButtonSpinner({ size }: Readonly<{ size: ButtonSize }>) {
  return (
    <svg
      className={cn('animate-spin shrink-0', spinnerSizeClass[size])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export const Button = ({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  disabled,
  children,
  ref,
  ...props
}: ButtonProps) => (
  <button
    ref={ref}
    disabled={disabled || isLoading}
    className={cn(
        'inline-flex items-center justify-center font-medium transition-colors',
        typographyTokens.buttonLabel,
        'ring-2',
        colorTokens.neutral.ringStrong,
        colorTokens.neutral.shadowHard,
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        'disabled:pointer-events-none disabled:opacity-50',
        borderTokens.radius.button,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
    )}
    aria-busy={isLoading || undefined}
    {...props}
  >
    {isLoading && <ButtonSpinner size={size} />}
    {!isLoading && leadingIcon && (
      <span className="shrink-0" aria-hidden="true">
        {leadingIcon}
      </span>
    )}
    {children}
    {!isLoading && trailingIcon && (
      <span className="shrink-0" aria-hidden="true">
        {trailingIcon}
      </span>
    )}
  </button>
);

Button.displayName = 'Button';
