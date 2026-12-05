'use client';

import {useEffect, useState} from 'react';
import {Book, BookA, BookText, Notebook, NotebookPen, NotebookText} from 'lucide-react';
import {cn} from '../utils/cn';
import {colorTokens} from '../tokens';

export interface LoaderProps {
    text?: string;
    className?: string;
}

const ICONS = [
    {component: Book, name: 'book'},
    {component: Notebook, name: 'notebook'},
    {component: BookText, name: 'book-text'},
    {component: NotebookPen, name: 'notebook-pen'},
    {component: BookA, name: 'book-a'},
    {component: NotebookText, name: 'notebook-text'},
];

export const Loader = ({text, className}: LoaderProps) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % ICONS.length);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={cn('flex flex-col items-center justify-center gap-4 p-8', className)}>
            <div className="relative w-12 h-12 flex items-center justify-center">
                {ICONS.map((icon, i) => {
                    const Icon = icon.component;
                    const isPrimary = i % 2 === 0;
                    return (
                        <Icon
                            key={icon.name}
                            className={cn(
                                'absolute w-12 h-12 transition-all duration-700 ease-in-out',
                                isPrimary ? colorTokens.primary.text : colorTokens.secondary.text,
                                index === i
                                    ? 'opacity-100 scale-100 rotate-0'
                                    : 'opacity-0 scale-75 rotate-12 pointer-events-none'
                            )}
                        />
                    );
                })}
            </div>
            {text && <p className="text-gray-600 font-medium animate-pulse">{text}</p>}
        </div>
    );
};
