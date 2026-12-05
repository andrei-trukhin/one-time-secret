import type {ReactNode} from 'react';
import {cn, Header, HeaderSize, Text, TextSize, titleSpacing} from '../../atoms';

export type DescriptionBlockVariant = 'base' | 'small' | 'tiny';

export interface DescriptionBlockProps {
    /** Section heading */
    header: string;
    /** Descriptive content below the heading */
    description: ReactNode;
    /** Visual size variant */
    variant?: DescriptionBlockVariant;
    /** Additional class names for the wrapper element */
    className?: string;
}

const headerSizeMap: Record<DescriptionBlockVariant, HeaderSize> = {
    base: 2,
    small: 3,
    tiny: 4
};

const textSizeMap: Record<DescriptionBlockVariant, TextSize> = {
    base: 'base',
    small: 'small',
    tiny: 'tiny',
};

export function DescriptionBlock({header, description, variant = 'base', className}: Readonly<DescriptionBlockProps>) {
    return (
        <div className={cn('flex flex-col', className)}>
            <Header size={headerSizeMap[variant]} className={cn(
                titleSpacing.sm,
                className
            )}>{header}</Header>
            <Text size={textSizeMap[variant]} className={className}>{description}</Text>
        </div>
    );
}

DescriptionBlock.displayName = 'DescriptionBlock';
