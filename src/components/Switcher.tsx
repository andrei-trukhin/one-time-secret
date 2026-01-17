'use client'

import React from 'react';

interface SwitcherProps {
  options: [{ id: string; label: string }, { id: string; label: string }];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Switcher: React.FC<SwitcherProps> = ({
  options,
  activeId,
  onChange,
  className = '',
}) => {
  const handleToggle = () => {
    const nextOption = options.find((option) => option.id !== activeId);
    if (nextOption) {
      onChange(nextOption.id);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`group relative flex w-full p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-300 ${className}`}
    >
      {options.map((option) => {
        const isActive = option.id === activeId;
        return (
          <span
            key={option.id}
            className={`
              relative z-10 flex-1 px-4 py-2 sm:py-1.5 text-sm font-medium rounded-md transition-all duration-200
              ${isActive 
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm' 
                : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300'}
            `}
          >
            {option.label}
          </span>
        );
      })}
    </button>
  );
};
