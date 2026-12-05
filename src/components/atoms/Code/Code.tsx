'use client';

import React, {useRef, useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {cn} from '../utils/cn';
import {borderTokens, colorTokens, gapTokens} from '../tokens';
import {IconButton} from '../IconButton/IconButton';
import {Text} from '../Text/Text';

export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  ref?: React.Ref<HTMLPreElement>;
}

export interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {
  ref?: React.Ref<HTMLElement>;
}

export const CodeBlock = ({ className, ref, children, ...props }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
      <div className={cn(
          'flex flex-col p-4',
          gapTokens.xs,
          borderTokens.radius.sm,
          borderTokens.width,
          colorTokens.neutral.border,
          colorTokens.neutral.surfaceSubtle,
      )}>
          <div className={cn('flex justify-end')}>
              <IconButton
                  icon={copied ? <Check size={14}/> : <Copy size={14}/>}
                  color="neutral"
                  onClick={handleCopy}
                  className=""
                  aria-label="Copy code"
              />
          </div>
          <pre
              ref={(node) => {
                  preRef.current = node;
                  if (typeof ref === 'function') ref(node);
                  else if (ref) ref.current = node;
              }}
              className={cn(
                  'font-mono overflow-x-auto',
                  '[&>code]:bg-transparent [&>code]:p-0 [&>code]:rounded-none [&>code]:border-none',
                  className,
              )}
              {...props}
          >
            {children}
          </pre>
    </div>
  );
};

CodeBlock.displayName = 'CodeBlock';

export const InlineCode = ({ className, ref, children, ...props }: InlineCodeProps) => (
  <code
    ref={ref}
    className={cn(
        'font-mono px-1.5 py-0.5',
      borderTokens.radius.sm,
      borderTokens.width,
      colorTokens.neutral.border,
      colorTokens.neutral.surfaceSubtle,
      className,
    )}
    {...props}
  >
      <Text as="span">{children}</Text>
  </code>
);

InlineCode.displayName = 'InlineCode';
