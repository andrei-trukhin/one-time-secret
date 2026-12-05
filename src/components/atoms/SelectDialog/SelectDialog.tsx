'use client'

import React, {useEffect, useId, useRef, useState} from 'react';
import {CheckIcon, ChevronDownIcon} from 'lucide-react';
import {Button, type ButtonSize, type ButtonVariant} from '../Button/Button';
import {Card, CardContent} from '../Card/Card';
import {colorTokens, DescriptionBlock, gapTokens, ModalTemplate, Text} from '@/components/atoms';
import {cn} from '../utils/cn';

export interface SelectDialogOption<T extends string = string> {
    id: T;
    label: string;
    disabled?: boolean;
}

export interface SelectDialogProps<T extends string = string>
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    options: readonly SelectDialogOption<T>[];
    value?: T;
    onChange: (value: T) => void;
    label?: string;
    dialogTitle?: string;
    placeholder?: string;
    error?: string;
    helperText?: string;
    triggerVariant?: ButtonVariant;
    triggerSize?: ButtonSize;
    fullWidth?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}

export const SelectDialog = <T extends string = string>({
    options,
    value,
    onChange,
    label,
    dialogTitle,
    placeholder = 'Select…',
    error,
    helperText,
    triggerVariant = 'outline',
    triggerSize = 'md',
    fullWidth = false,
    className,
    ref,
    id: providedId,
    ...props
}: SelectDialogProps<T>) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const generatedId = useId();
    const listboxId = providedId ?? generatedId;
    const errorId = `${listboxId}-error`;
    const helperId = `${listboxId}-helper`;

    const selectedOption = options.find((o) => o.id === value);
    const hasError = Boolean(error);
    const hasHelperText = Boolean(helperText);

    const describedBy = [hasError ? errorId : null, hasHelperText ? helperId : null]
        .filter(Boolean)
        .join(' ') || undefined;

    const close = () => setIsOpen(false);
    const open = () => setIsOpen(true);

    // Lock body scroll while dialog is open
    useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prevOverflow;
        };
    }, [isOpen]);

    // Focus selected (or first) option when dialog opens
    useEffect(() => {
        if (!isOpen) return;
        const selectedEl = listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
        const firstEl = listRef.current?.querySelector<HTMLButtonElement>('[role="option"]:not([disabled])');
        (selectedEl ?? firstEl)?.focus();
    }, [isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
        const items = Array.from(
            listRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]:not([disabled])') ?? [],
        );
        const focused = document.activeElement as HTMLButtonElement;
        const index = items.indexOf(focused);

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                items[(index + 1) % items.length]?.focus();
                break;
            case 'ArrowUp':
                e.preventDefault();
                items[(index - 1 + items.length) % items.length]?.focus();
                break;
            case 'Home':
                e.preventDefault();
                items[0]?.focus();
                break;
            case 'End':
                e.preventDefault();
                items[items.length - 1]?.focus();
                break;
        }
    };

    const handleSelect = (option: SelectDialogOption<T>) => {
        if (option.disabled) return;
        close();
        triggerRef.current?.focus();
        onChange(option.id);
    };

    const dialog =
            <Card
                className={cn(
                    'flex',
                    gapTokens.md
                )}
            >
                <CardContent>
                    <Card
                        variant="shadowed">
                        <CardContent>
                            <DescriptionBlock header={dialogTitle ?? label ?? ''} description={''}/>
                        </CardContent>
                    </Card>

                    <ul
                        ref={listRef}
                        role="listbox"
                        aria-orientation="vertical"
                        onKeyDown={handleKeyDown}
                        className="flex-1 overflow-y-auto p-1"
                    >
                        {options.map((option) => {
                            const isSelected = option.id === value;
                            return (
                                <li key={option.id} role="none" className="p-1">
                                    <Button
                                        role="option"
                                        variant="ghost"
                                        disabled={option.disabled}
                                        tabIndex={-1}
                                        aria-selected={isSelected}
                                        trailingIcon={isSelected ? <CheckIcon/> : undefined}
                                        onClick={(e) => {
                                            handleSelect(option);
                                            e.stopPropagation();
                                        }}
                                        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left"
                                    >
                                        {option.label}
                                    </Button>
                                </li>
                            );
                        })}
                    </ul>
                </CardContent>
            </Card>;

    return (
        <div
            ref={ref}
            className={cn('flex flex-col gap-1.5 items-start', fullWidth && 'w-full', className)}
            {...props}
        >
            {label && (
                <label
                    htmlFor={listboxId}
                    className={cn(
                        'uppercase',
                        'italic',
                        colorTokens.neutral.labelText,
                    )}
                >
                    <Text size={"tiny"}>{label}</Text>
                </label>
            )}
            <Button
                ref={triggerRef}
                id={listboxId}
                variant={triggerVariant}
                size={triggerSize}
                trailingIcon={<ChevronDownIcon/>}
                fullWidth={fullWidth}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                aria-invalid={hasError ? 'true' : 'false'}
                aria-describedby={describedBy}
                className={cn('justify-between', hasError && 'ring-red-500')}
                onClick={(e) => {
                    open();
                    e.stopPropagation();
                }}
            >
                {selectedOption?.label ?? placeholder}
            </Button>
            {hasHelperText && !hasError && (
                <p id={helperId} className="text-xs text-zinc-500 dark:text-zinc-400">
                    {helperText}
                </p>
            )}
            {hasError && (
                <p id={errorId} className="text-xs font-medium text-red-500 dark:text-red-900" role="alert">
                    {error}
                </p>
            )}
            {isOpen && <ModalTemplate onClose={close}>
                {dialog}
            </ModalTemplate>}
        </div>
    );
};

SelectDialog.displayName = 'SelectDialog';
