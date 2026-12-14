import { Loader2 } from "lucide-react";

export default function DashboardLoading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />

        <div className="text-center">
          <p className="text-sm font-medium text-foreground">
            Loading your workspace
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Preparing your dashboard experience...
          </p>
        </div>
      </div>
    </div>
  );
}
