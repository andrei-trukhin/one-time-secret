"use client";

import { SearchX } from "lucide-react";
import { useTranslation } from "react-i18next";
import Link from "next/link";

export function SecretNotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md py-2 px-8 text-center animate-in fade-in zoom-in duration-300">
      <div className="mb-4 p-4 bg-zinc-100 dark:bg-zinc-900 rounded-full">
        <SearchX className="w-12 h-12 text-zinc-400 dark:text-zinc-600" />
      </div>
      <h2 className="text-2xl font-bold text-black dark:text-zinc-50 mb-2">
        {t('home.secret.notFound')}
      </h2>
      <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-xs">
        {t('home.secret.notFoundDescription', 'This secret may have already been read or it never existed.')}
      </p>
      <Link 
        href="/"
        className="inline-flex items-center justify-center px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-md font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors active:scale-[0.98] w-full sm:w-auto"
      >
        {t('home.share.newSecretButton')}
      </Link>
    </div>
  );
}
