import React from 'react';
import { cn } from '../utils/cn';
import { colorTokens } from '../tokens';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: React.Ref<HTMLAnchorElement>;
}

export const Link = ({ className, ref, children, ...props }: LinkProps) => (
  <a
    ref={ref}
    className={cn(
      'underline underline-offset-2 transition-colors hover:text-primary-700',
      colorTokens.primary.text,
      className,
    )}
    {...props}
  >
    {children}
  </a>
);

Link.displayName = 'Link';
