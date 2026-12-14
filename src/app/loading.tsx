export default function Loading() {
  return (
    <main
      className="flex min-h-[70vh] items-center justify-center px-6"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-indigo-500/15 border-t-indigo-500" />
          <span className="text-lg font-semibold text-indigo-500">a.</span>
        </div>

        <div className="text-center">
          <p className="text-sm font-medium">Preparing your experience</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Please wait a moment...
          </p>
        </div>
      </div>
    </main>
  );
}
