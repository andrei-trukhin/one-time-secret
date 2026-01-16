"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface GeneratedUrlProps {
  url: string;
  copyLabel: string;
  copiedLabel: string;
  newSecretLabel?: string;
  onNewSecret?: () => void;
  className?: string;
}

export const GeneratedUrl: React.FC<GeneratedUrlProps> = ({
  url,
  copyLabel,
  copiedLabel,
  newSecretLabel,
  onNewSecret,
  className = "",
}) => {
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
    <div className={`w-full space-y-2 ${className}`}>
      <div className="relative flex items-center">
        <div className="w-full h-10 px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400 truncate pr-24">
          {url}
        </div>
        <button
          onClick={handleCopy}
          className="absolute right-1 top-1 bottom-1 px-3 flex items-center gap-1.5 text-xs font-medium bg-black dark:bg-white text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              {copiedLabel}
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              {copyLabel}
            </>
          )}
        </button>
      </div>
      {onNewSecret && newSecretLabel && (
        <button
          onClick={onNewSecret}
          className="w-full h-10 border border-zinc-200 dark:border-zinc-800 text-zinc-950 dark:text-zinc-50 rounded-md font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
        >
          {newSecretLabel}
        </button>
      )}
    </div>
  );
};
