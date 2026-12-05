'use client';

import React, {useCallback, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {cn} from '../utils/cn';
import {colorTokens} from '../tokens';
import {Button} from '../Button/Button';
import {Text} from '../Text/Text';

export interface ButtonSliderProps {
    items: React.ReactNode[];
    initialIndex?: number;
    onChange?: (index: number) => void;
    className?: string;
}

type AnimPhase = 'idle' | 'exiting' | 'entering';
type NavDir = 'prev' | 'next';

const DOT_THRESHOLD = 10;

function wrap(index: number, total: number): number {
    return ((index % total) + total) % total;
}

const ANIM_CLASS: Record<AnimPhase, Partial<Record<NavDir, string>>> = {
    idle: {},
    exiting: {
        prev: 'animate-slide-exit-left',
        next: 'animate-slide-exit-right',
    },
    entering: {
        prev: 'animate-slide-enter-from-left',
        next: 'animate-slide-enter-from-right',
    },
};

function DotIndicators({total, current}: Readonly<{ total: number; current: number }>) {
    return (
        <div aria-label="Slide indicators" className="flex items-center gap-1.5">
            {Array.from({length: total}).map((_, i) => (
                <div
                    key={i}
                    aria-current={i === current ? 'true' : undefined}
                    className={cn(
                        'rounded-full transition-all duration-200',
                        'inset-shadow-[1px_1px_0px_rgba(0,0,0,0.5)]',
                        i === current
                            ? cn('w-4 h-1.5', colorTokens.neutral.surfaceSubtle)
                            : cn('w-1.5 h-1.5', colorTokens.neutral.surfaceDark),
                    )}
                />
            ))}
        </div>
    );
}

function TextIndicator({current, total}: Readonly<{ current: number; total: number }>) {
    return (
        <Text
            aria-label={`Slide ${current + 1} of ${total}`}
            className={"tabular-nums"}
        >
            {current + 1}/{total}
        </Text>
    );
}

export const ButtonSlider = ({
                                 items,
                                 initialIndex = 0,
                                 onChange,
                                 className,
                             }: ButtonSliderProps) => {
    const safeInitial = Math.max(0, Math.min(initialIndex, items.length - 1));
    const [currentIndex, setCurrentIndex] = useState(safeInitial);
    const [displayIndex, setDisplayIndex] = useState(safeInitial);
    const [phase, setPhase] = useState<AnimPhase>('idle');
    const [direction, setDirection] = useState<NavDir>('next');
    const pendingIndex = useRef<number | null>(null);

    const navigate = useCallback(
        (dir: NavDir) => {
            const next = wrap(dir === 'prev' ? currentIndex - 1 : currentIndex + 1, items.length);
            pendingIndex.current = next;
            setCurrentIndex(next);
            setDirection(dir);
            setPhase('exiting');
            onChange?.(next);
        },
        [currentIndex, items.length, onChange],
    );

    const handleAnimationEnd = useCallback(() => {
        if (phase === 'exiting') {
            if (pendingIndex.current !== null) {
                setDisplayIndex(pendingIndex.current);
            }
            setPhase('entering');
        } else if (phase === 'entering') {
            setPhase('idle');
            pendingIndex.current = null;
        }
    }, [phase]);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                navigate('prev');
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                navigate('next');
            }
        },
        [navigate],
    );

    if (items.length === 0) return null;

    const showDots = items.length < DOT_THRESHOLD;
    const animClass = phase !== 'idle' ? ANIM_CLASS[phase][direction] : undefined;

    return (
        <section
            aria-label="Button slider"
            tabIndex={0}
            className={cn(
                'flex flex-col w-full h-full',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
                colorTokens.primary.ring,
                className,
            )}
            onKeyDown={handleKeyDown}
        >
            <div
                aria-label={`Slide ${currentIndex + 1} of ${items.length}`}
                className={cn('flex-1 min-h-0', animClass)}
                onAnimationEnd={handleAnimationEnd}
            >
                {items[displayIndex]}
            </div>

            {items.length > 1 && (
                <div className="flex items-center justify-between mt-4 px-1">
                    <Button
                        aria-label="Previous slide"
                        variant={"outline"}
                        leadingIcon={<ChevronLeft/>}
                        onClick={() => navigate('prev')}
                    />

                    <div className="flex items-center justify-center">
                        {showDots ? (
                            <DotIndicators total={items.length} current={currentIndex}/>
                        ) : (
                            <TextIndicator current={currentIndex} total={items.length}/>
                        )}
                    </div>

                    <Button
                        aria-label="Next slide"
                        variant={"outline"}
                        leadingIcon={<ChevronRight/>}
                        onClick={() => navigate('next')}
                    />
                </div>
            )}
        </section>
    );
};

ButtonSlider.displayName = 'ButtonSlider';
