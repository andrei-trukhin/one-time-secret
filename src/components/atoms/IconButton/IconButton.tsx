import { ReactNode } from 'react';
import { cn } from '../utils/cn';
import { colorTokens } from '../tokens';

export type IconButtonColor = 'primary' | 'secondary' | 'danger' | 'success' | 'neutral';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: React.Ref<HTMLButtonElement>;
  icon: ReactNode;
  color?: IconButtonColor;
}

const colorClasses: Record<IconButtonColor, string> = {
  primary: cn(colorTokens.primary.text, 'hover:opacity-80', 'transition-opacity'),
  secondary: cn(colorTokens.secondary.text, 'hover:opacity-80', 'transition-opacity'),
  danger: cn(colorTokens.danger.text, 'hover:opacity-80', 'transition-opacity'),
  success: cn(colorTokens.success.text, 'hover:opacity-80', 'transition-opacity'),
  neutral: cn(colorTokens.neutral.textMuted, 'hover:opacity-80', 'transition-opacity'),
};

export function IconButton({
  icon,
  color = 'primary',
  disabled = false,
  className,
  ref,
  ...props
}: Readonly<IconButtonProps>) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        colorClasses[color],
        disabled && 'disabled:pointer-events-none disabled:opacity-50',
        className
      )}
      disabled={disabled}
      {...props}
    >
      <span aria-hidden="true" className="shrink-0">
        {icon}
      </span>
    </button>
  );
}

IconButton.displayName = 'IconButton';
