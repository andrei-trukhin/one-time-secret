"use client";

import React, { useState } from "react";
import NextLink from "next/link";
import { KeySquare, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams, usePathname } from "next/navigation";
import { locales, localeMetadata } from "@/config/i18n";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import {
  Card,
  CardContent,
  cn,
  colorTokens,
  gapTokens,
  IconButton,
  Text,
} from "@/components/atoms";

export function Header() {
  const { t, i18n } = useTranslation();
  const { locale } = useParams();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: t("common.nav.home"), href: `/${locale}` },
    { label: t("common.nav.about"), href: `/${locale}/about` },
    { label: t("common.nav.privacy"), href: `/${locale}/privacy` },
  ];

  const getTranslatedPath = (targetLocale: string) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    segments[1] = targetLocale;
    return segments.join("/");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-secondary-900",
        colorTokens.neutral.divider,
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NextLink
          href={`/${locale}`}
          className={cn("flex items-center", gapTokens.sm)}
        >
          <Card variant="subtle">
            <div className={"flex justify-center p-2"}>
              <KeySquare size={20} aria-hidden="true" />
            </div>
          </Card>
          <Text as="span" weight="bold">One-Time Secret</Text>
        </NextLink>

        {/* Desktop Navigation */}
        <div className={cn("hidden md:flex md:items-center", gapTokens.xxl)}>
          <nav className={cn("flex items-center", gapTokens.xxl)}>
            {navItems.map((item) => (
              <NextLink key={item.href} href={item.href}>
                <Text
                  as="span"
                  size="small"
                  className={cn(
                    colorTokens.neutral.textMuted,
                    "transition-colors hover:text-black hover:dark:text-white",
                  )}
                >
                  {item.label}
                </Text>
              </NextLink>
            ))}
          </nav>

          <div className={cn("flex items-center border-l pl-8", colorTokens.neutral.divider)}>
            <LocaleSwitcher />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <IconButton
            color="neutral"
            aria-label="Open main menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            icon={isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className={cn("md:hidden border-t", colorTokens.neutral.divider)}>
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navItems.map((item) => (
              <NextLink
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-md px-3 py-2",
                  "hover:bg-zinc-100 hover:dark:bg-zinc-900",
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                <Text as="span" className={colorTokens.neutral.textMuted}>
                  {item.label}
                </Text>
              </NextLink>
            ))}
          </div>
          <div className={cn("border-t px-4 py-4", colorTokens.neutral.divider)}>
            <div className={cn("flex flex-col", gapTokens.sm)}>
              {locales.map((loc) => (
                <NextLink
                  key={loc}
                  href={getTranslatedPath(loc)}
                  onClick={() => {
                    i18n.changeLanguage(loc);
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center rounded-md px-3 py-2 transition-colors",
                    gapTokens.md,
                    locale === loc
                      ? "bg-zinc-100 dark:bg-zinc-900"
                      : "hover:bg-zinc-50 hover:dark:bg-zinc-900",
                  )}
                >
                  <Text as="span" size="big">{localeMetadata[loc].icon}</Text>
                  <Text as="span">{localeMetadata[loc].label}</Text>
                </NextLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
