'use client'

import React from 'react';
import {Button, cn, gapTokens} from "@/components/atoms";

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
}) => {
  const handleToggle = () => {
    const nextOption = options.find((option) => option.id !== activeId);
    if (nextOption) {
      onChange(nextOption.id);
    }
  };

  return (
      <div className={cn(
          'flex',
          gapTokens.sm
      )}>
        {options.map((option) => {
          const isActive = option.id === activeId;
          return (
              <Button
                  className={cn(
                      "w-full"
                  )}
                  onClick={() => {
                    if (isActive) return;
                    handleToggle()
                  }}
                  key={option.id}
                  variant={isActive ? 'secondary' : 'ghost'}>
                {option.label}
              </Button>
          );
        })}
      </div>
  );
};
