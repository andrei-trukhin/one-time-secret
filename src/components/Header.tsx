"use client";

import { useTranslation } from "react-i18next";

export function Header() {
  const { t } = useTranslation();
  return (
    <h1 className="max-w-md text-2xl sm:text-3xl font-semibold leading-tight sm:leading-10 tracking-tight text-black dark:text-zinc-50">
      {t('home.header.title')}
    </h1>
  );
}
