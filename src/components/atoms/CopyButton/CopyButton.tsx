'use client';

import React, {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {Button, ButtonProps, ButtonSize} from '../Button/Button';

export type CopyButtonSize = 'tiny' | ButtonSize;

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick' | 'leadingIcon' | 'children' | 'variant' | 'size'> {
  value: string;
  copyLabel?: React.ReactNode;
  copiedLabel?: React.ReactNode;
  size?: CopyButtonSize;
  resetDelayMs?: number;
  onCopied?: () => void;
}

const iconSizeClass: Record<CopyButtonSize, string> = {
  tiny: 'w-3.5 h-3.5',
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

export const CopyButton = ({
  value,
  copyLabel,
  copiedLabel,
  size = 'md',
  resetDelayMs = 2000,
  onCopied,
  className,
  ...props
}: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), resetDelayMs);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const isTiny = size === 'tiny';
  const iconClass = iconSizeClass[size];
  const icon = copied ? <Check className={iconClass} /> : <Copy className={iconClass} />;

  if (isTiny) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCopy}
        {...props}
      >
        {icon}
      </Button>
    );
  }

  return (
    <Button
      variant={copied ? 'ghost' : 'secondary'}
      size={size}
      leadingIcon={icon}
      onClick={handleCopy}
      className={className}
      {...props}
    >
      {copied ? copiedLabel : copyLabel}
    </Button>
  );
};

CopyButton.displayName = 'CopyButton';
