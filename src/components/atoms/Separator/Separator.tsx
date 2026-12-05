import React from 'react';
import { cn } from '../utils/cn';
import { colorTokens } from '../tokens';

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  ref?: React.Ref<HTMLHRElement>;
}

export const Separator = ({ className, ref, ...props }: SeparatorProps) => (
  <hr
    ref={ref}
    className={cn('border-0 border-t', colorTokens.neutral.border, className)}
    {...props}
  />
);

Separator.displayName = 'Separator';
