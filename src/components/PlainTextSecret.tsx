interface PlainTextSecretProps {
  secret: string;
}

export function PlainTextSecret({ secret }: PlainTextSecretProps) {
  return (
    <div className="w-full p-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md whitespace-pre-wrap wrap-break-word text-sm text-zinc-800 dark:text-zinc-200 min-h-25">
      {secret}
    </div>
  );
}
