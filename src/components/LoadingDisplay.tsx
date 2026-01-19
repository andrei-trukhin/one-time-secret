export const LoadingDisplay = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-zinc-200 dark:border-zinc-800"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-black dark:border-t-black animate-spin"></div>
      </div>
    </div>
  );
};
