import {Card, CardContent, CopyButton} from "@/components/atoms";

interface JsonObjectSecretProps {
  secret: string;
}

export function JsonObjectSecret({ secret }: JsonObjectSecretProps) {
  let parsed: Record<string, string> = {};
  try {
    const data = JSON.parse(secret || "{}");
    if (typeof data === "object" && data !== null) {
      parsed = data;
    }
  } catch (e) {
    console.error("Failed to parse secret as JSON", e);
  }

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
        const stringValue = value;
        return (
          <Card
            key={key}
          >
            <CardContent>
              <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Key
              </span>
                <CopyButton
                    value={key}
                    size="tiny"
                    copyLabel="Copy Key"
                />
              </div>
              <div className="font-mono text-sm text-zinc-900 dark:text-zinc-100 break-all">
                {key}
              </div>

              <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Value
              </span>
                <CopyButton
                    value={stringValue}
                    size="tiny"
                    copyLabel="Copy Value"
                />
              </div>
              <div className="font-mono text-sm text-zinc-900 dark:text-zinc-100 break-all whitespace-pre-wrap">
                {stringValue}
              </div>
            </CardContent>

          </Card>
        );
      })}
    </div>
  );
}
