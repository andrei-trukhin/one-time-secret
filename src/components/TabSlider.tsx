"use client";

import React, { useState, useRef, useEffect, useId } from "react";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabSliderProps {
  tabs: Tab[];
  defaultTabId?: string;
  className?: string;
}

export const TabSlider: React.FC<TabSliderProps> = ({
  tabs,
  defaultTabId,
  className = "",
}) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || tabs[0]?.id);
  const [sliderStyle, setSliderStyle] = useState<React.CSSProperties>({});
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const tabListRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useEffect(() => {
    const activeIndex = tabs.findIndex((tab) => tab.id === activeTabId);
    const activeTabElement = tabsRef.current[activeIndex];

    if (activeTabElement && tabListRef.current) {
      const { offsetLeft, offsetWidth } = activeTabElement;
      setSliderStyle({
        left: `${offsetLeft}px`,
        width: `${offsetWidth}px`,
      });
    }
  }, [activeTabId, tabs]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let newIndex = -1;
    if (e.key === "ArrowRight") {
      newIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      newIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      newIndex = 0;
    } else if (e.key === "End") {
      newIndex = tabs.length - 1;
    }

    if (newIndex !== -1) {
      const nextTab = tabs[newIndex];
      setActiveTabId(nextTab.id);
      tabsRef.current[newIndex]?.focus();
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Selection tabs"
        className="relative flex border-b border-zinc-200 dark:border-zinc-800"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTabId === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabsRef.current[index] = el;
              }}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${tab.id}`}
              id={`${baseId}-tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTabId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative z-10 flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-500 ${
                isActive
                  ? "text-zinc-950 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
        {/* Animated Slider */}
        <div
          className="absolute bottom-0 h-0.5 bg-zinc-950 transition-all duration-300 ease-out dark:bg-zinc-50"
          style={sliderStyle}
          aria-hidden="true"
        />
      </div>

      <div className="mt-4">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`${baseId}-panel-${tab.id}`}
            aria-labelledby={`${baseId}-tab-${tab.id}`}
            hidden={activeTabId !== tab.id}
            className="animate-in fade-in slide-in-from-bottom-1 duration-300 focus:outline-none"
            tabIndex={0}
          >
            {activeTabId === tab.id && tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};
