import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface JsonObjectSecretProps {
  secret: string;
}

export function JsonObjectSecret({ secret }: JsonObjectSecretProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  let parsed: Record<string, string> = {};
  try {
    const data = JSON.parse(secret || "{}");
    if (typeof data === "object" && data !== null) {
      parsed = data;
    }
  } catch (e) {
    console.error("Failed to parse secret as JSON", e);
  }

  const handleCopy = (text: string, type: "key" | "value", identifier: string) => {
    navigator.clipboard.writeText(text);
    if (type === "key") {
      setCopiedKey(identifier);
      setTimeout(() => setCopiedKey(null), 2000);
    } else {
      setCopiedValue(identifier);
      setTimeout(() => setCopiedValue(null), 2000);
    }
  };

  const entries = Object.entries(parsed);

  if (entries.length === 0) {
    return (
      <div className="w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-sm text-zinc-500 italic">
        Empty or invalid JSON object
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      {entries.map(([key, value]) => {
        const stringValue = typeof value === "string" ? value : JSON.stringify(value);
        return (
          <div
            key={key}
            className="flex flex-col gap-2 p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Key
              </span>
              <button
                onClick={() => handleCopy(key, "key", key)}
                className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors"
                title="Copy Key"
              >
                {copiedKey === key ? (
                  <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                )}
              </button>
            </div>
            <div className="font-mono text-sm text-zinc-900 dark:text-zinc-100 break-all">
              {key}
            </div>

            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Value
              </span>
              <button
                onClick={() => handleCopy(stringValue, "value", key)}
                className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors"
                title="Copy Value"
              >
                {copiedValue === key ? (
                  <Check className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                )}
              </button>
            </div>
            <div className="font-mono text-sm text-zinc-900 dark:text-zinc-100 break-all whitespace-pre-wrap">
              {stringValue}
            </div>
          </div>
        );
      })}
    </div>
  );
}
