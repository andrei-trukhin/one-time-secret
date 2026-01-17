"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { locales, localeMetadata, Locale } from "@/config/i18n";

export function LocaleSwitcher() {
  const { i18n } = useTranslation();
  const { locale } = useParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = (locale as Locale) || "en";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getTranslatedPath = (targetLocale: string) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    segments[1] = targetLocale;
    return segments.join("/");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-md border border-zinc-100 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-black dark:text-zinc-300 dark:hover:bg-zinc-900"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span>{localeMetadata[currentLocale].icon}</span>
        <span className="hidden sm:inline">{localeMetadata[currentLocale].label}</span>
        <span className="sm:hidden uppercase">{currentLocale}</span>
        <svg
          className={`h-4 w-4 text-zinc-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-md border border-zinc-100 bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-zinc-800 dark:bg-black">
          {locales.map((loc) => (
            <Link
              key={loc}
              href={getTranslatedPath(loc)}
              onClick={() => {
                i18n.changeLanguage(loc);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 rounded-sm px-3 py-2 text-sm transition-colors ${
                locale === loc
                  ? "bg-zinc-100 text-black dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
              }`}
            >
              <span>{localeMetadata[loc].icon}</span>
              <span>{localeMetadata[loc].label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
