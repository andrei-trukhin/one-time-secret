interface ErrorDisplayProps {
  message?: string;
}

export function ErrorDisplay({ message = "Secret not found" }: ErrorDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md p-8 text-center bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg">
      <p className="text-red-500 font-medium">{message}</p>
    </div>
  );
}
