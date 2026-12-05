import React from 'react';
import { cn } from '../utils/cn';
import { colorTokens } from '../tokens';
import { Text } from '../Text/Text';

export interface BlockquoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  ref?: React.Ref<HTMLQuoteElement>;
}

export const Blockquote = ({ className, ref, children, ...props }: BlockquoteProps) => (
  <blockquote
    ref={ref}
    className={cn(
      'border-l-4 pl-4 py-1 my-2 italic',
      colorTokens.neutral.border,
      className,
    )}
    {...props}
  >
    <Text as="div">{children}</Text>
  </blockquote>
);

Blockquote.displayName = 'Blockquote';
