import React from 'react';
import {cn} from '../utils/cn';
import {colorTokens, typography} from '../tokens';

export type HeaderSize = 1 | 2 | 3 | 4;

export interface HeaderProps extends React.HTMLAttributes<HTMLHeadingElement> {
    size?: HeaderSize;
    ref?: React.Ref<HTMLHeadingElement>;
    variant?: 'primary' | 'secondary';
}

const tagMap: Record<HeaderSize, 'h1' | 'h2' | 'h3' | 'h4'> = {
    1: 'h1',
    2: 'h2',
    3: 'h3',
    4: 'h4',
};

const sizeClasses: Record<HeaderSize, string> = {
    1: cn(typography.size.huge, typography.weight.bold),
    2: cn(typography.size.big, typography.weight.bold),
    3: cn(typography.size.base, typography.weight.bold),
    4: cn(typography.size.base, typography.weight.regular),
};

export const Header = ({size = 1, className, ref, children, ...props}: HeaderProps) => {
    const Tag = tagMap[size];
    return (
        <Tag
            ref={ref}
            className={cn(
                colorTokens.neutral.text,
                sizeClasses[size],
                className,
            )}
            {...props}
        >
            {children}
        </Tag>
    );
};

Header.displayName = 'Header';
