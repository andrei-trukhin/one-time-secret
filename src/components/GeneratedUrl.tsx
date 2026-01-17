"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslation } from "react-i18next";

interface GeneratedUrlProps {
  url: string;
  onNewSecret?: () => void;
  className?: string;
}

export const GeneratedUrl: React.FC<GeneratedUrlProps> = ({
  url,
  onNewSecret,
  className = "",
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className={`w-full space-y-4 ${className}`}>
      <div className="relative flex flex-col sm:flex-row gap-2">
        <div className="flex-1 h-12 px-3 flex items-center text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400 overflow-hidden">
          <span className="truncate w-full">{url}</span>
        </div>
        <button
          onClick={handleCopy}
          className="h-12 sm:h-auto sm:px-4 flex items-center justify-center gap-2 text-sm font-semibold bg-black dark:bg-white text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              {t('home.share.copiedLabel')}
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              {t('home.share.copyLabel')}
            </>
          )}
        </button>
      </div>
      {onNewSecret && (
        <button
          onClick={onNewSecret}
          className="w-full h-12 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50 rounded-md font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors active:bg-zinc-100 dark:active:bg-zinc-800"
        >
          {t('home.share.newSecretButton')}
        </button>
      )}
    </div>
  );
};
