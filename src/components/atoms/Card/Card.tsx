import React from 'react';
import {cn} from '../utils/cn';
import {borderTokens, colorTokens, edgeSpacing, innerSpacing, spacingTokens, typographyTokens} from '../tokens';

export type CardVariant = 'default' |
    'subtle' |
    'shadowed' |
    'shadowed-subtle' |
    'inset-shadowed' |
    'success-shadowed' |
    'warning-shadowed' |
    'dashed';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  ref?: React.Ref<HTMLDivElement>;
  color?: string;
  marker?: string;
  onClick?: () => void;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HTMLDivElement>;
}

const variantClasses: Record<CardVariant, string> = {
  default: cn(colorTokens.neutral.surface, colorTokens.neutral.border),
  subtle: cn(colorTokens.neutral.surfaceSubtle, colorTokens.neutral.border),
  shadowed: cn(
      colorTokens.neutral.surface,
      colorTokens.neutral.border,
      'shadow-volume-neutral-400'
  ),
  'shadowed-subtle': cn(
      colorTokens.neutral.surfaceSubtle,
      colorTokens.neutral.border,
      'shadow-volume-neutral-500'
  ),
  'inset-shadowed': cn(
      colorTokens.neutral.surface, colorTokens.neutral.border,
      'inset-shadow-[1px_1px_0px_rgba(0,0,0,0.4)]'
  ),
  'success-shadowed': cn(colorTokens.success.lightBg, colorTokens.success.solidBorder, 'shadow-success'),
  'warning-shadowed': cn('bg-warning-50', 'border-warning-300', 'shadow-warning'),
  'dashed': cn(
      'outline-gray-300 outline-2 outline-dashed',
      'border-0'
  ),
};

const hoverVariantClasses: Record<CardVariant, string> = {
  default: cn('hover:shadow-volume-neutral-400', 'transition-all duration-200'),
  subtle: cn('hover:shadow-volume-neutral-500', 'transition-all duration-200'),
  shadowed: cn('hover:shadow-flat-neutral-300', 'transition-all duration-200'),
  'shadowed-subtle': cn('hover:shadow-flat-neutral-400', 'transition-all duration-200'),
  'inset-shadowed': cn(),
  'success-shadowed': cn(),
  'warning-shadowed': cn(),
  'dashed': cn()
}

const colorClasses = (color?: string) => {
  return cn(color ? `bg-${color}` : '');
}

export const CardHeader = ({ className, ref, children, ...props }: CardHeaderProps) => (
  <div
    ref={ref}
    className={cn(
      'flex flex-col',
      spacingTokens.card.header,
      typographyTokens.cardTitle,
      colorTokens.neutral.text,
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

CardHeader.displayName = 'CardHeader';

export const CardContent = ({ className, ref, children, ...props }: CardContentProps) => (
  <div
    ref={ref}
    className={cn(edgeSpacing.sm, innerSpacing.lg, className)}
    {...props}
  >
    {children}
  </div>
);

CardContent.displayName = 'CardContent';

export const CardFooter = ({ className, ref, onClick, children, ...props }: CardFooterProps) => (
  <div
    ref={ref}
    className={cn(
      'flex items-center',
      spacingTokens.card.footer,
      colorTokens.neutral.divider,
      borderTokens.width,
      'border-t',
      onClick ? 'cursor-pointer' : '',
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

CardFooter.displayName = 'CardFooter';

export const Card = ({ className, variant = 'default', color, marker, ref, children, ...props }: CardProps) => (
  <div
    ref={ref}
    className={cn(
      'flex flex-col overflow-hidden',
      borderTokens.width,
        borderTokens.radius.md,
        variantClasses[variant],
        props.onClick ? hoverVariantClasses[variant] : '',
        props.onClick ? 'cursor-pointer' : '',
        colorClasses(color),
      marker ? 'relative' : '',
      className,
    )}
    {...props}
  >
    {marker && (
      <span className={cn(typographyTokens.caption, 'italic', 'absolute right-3 top-3')}>
        {marker}
      </span>
    )}
    {children}
  </div>
);

Card.displayName = 'Card';
