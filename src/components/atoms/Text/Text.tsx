import React from 'react';
import {cn} from '../utils/cn';
import {colorTokens, typography} from '../tokens';

export type TextSize = keyof typeof typography.size;
export type TextWeight = keyof typeof typography.weight;
export type TextAs = 'p' | 'span' | 'div' | 'label' | 'strong' | 'em';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
    size?: TextSize;
    weight?: TextWeight;
    as?: TextAs;
    ref?: React.Ref<HTMLElement>;
}

export const Text = ({
                         size = 'base',
                         weight = 'regular',
                         as: Tag = 'p',
                         className,
                         ref,
                         children,
                         ...props
                     }: TextProps) => {
    const Component = Tag as React.ElementType;
    return (
        <Component
            ref={ref}
            className={cn(
                typography.size[size],
                typography.weight[weight],
                colorTokens.neutral.text,
                className,
            )}
            {...props}
        >
            {children}
        </Component>
    );
};

Text.displayName = 'Text';
