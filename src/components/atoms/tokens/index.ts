export { typography } from './typography';

export { innerSpacing, gapTokens, blockSpacing, titleSpacing, edgeSpacing } from './spacing';

export { colorTokens } from './colors';

export * from './grid';

export const typographyTokens = {
    label: 'text-xs font-bold italic uppercase leading-none',
    buttonLabel: 'text-sm font-bold leading-none uppercase',
    description: 'text-sm leading-snug',
    hint: 'text-xs leading-snug',
    body: 'text-s leading-relaxed',
    bodyLg: 'text-base leading-relaxed',
    cardTitle: 'text-base font-semibold leading-tight',
    cardSubtitle: 'text-sm leading-snug',
    cardText: 'text-sm leading-relaxed',
    caption: 'text-xs leading-none tracking-wide uppercase font-medium',
    'h2-caption': 'text-3xl leading-none tracking-wide uppercase font-medium',
    'h3-caption': 'text-2xl leading-none tracking-wide uppercase font-medium',
    'h4-caption': 'text-xl leading-none tracking-wide uppercase font-medium',
    'h5-caption': 'text-lg leading-none tracking-wide uppercase font-medium',
    'h6-caption': 'text-base leading-none tracking-wide uppercase font-medium',
} as const;

export const borderTokens = {
    radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-lg',
        button: 'rounded-lg',
        'round-button': 'rounded-4xl'
    },
    width: 'border',
    widthLg: 'border-2',
} as const;

export const spacingTokens = {
    button: {
        sm: 'px-3 py-1.5',
        md: 'px-4 py-2',
        lg: 'px-5 py-2.5',
    },
    input: {
        sm: 'px-3 py-1.5',
        md: 'px-3 py-2',
        lg: 'px-4 py-2.5',
    },
    card: {
        padding: 'p-6',
        header: 'px-6 py-4',
        footer: 'px-6 py-4',
    },
} as const;

export const studyCardTokens = {
    shadow: 'shadow-lg',
    font: 'text-4xl font-normal italic leading-tight',
    innerBorder: 'border-2 border-dashed border-gray-300',
    minSize: 'min-w-[48px] min-h-[48px]',
} as const;
