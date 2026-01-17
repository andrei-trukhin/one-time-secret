"use client";

import { useTranslation } from "react-i18next";

export function Subheader() {
  const { t } = useTranslation();
  return (
    <p className="max-w-md text-zinc-500 dark:text-zinc-400 text-base sm:text-lg">
      {t('home.header.subtitle')}
    </p>
  );
}
