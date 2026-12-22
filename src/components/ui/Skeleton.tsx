import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("rounded-xl shimmer-beige", className)}
      aria-hidden="true"
    />
  );
}

export function ProfileCardSkeleton() {
  return (
    <div className="rounded-2xl bg-surface border border-border p-4 space-y-4 shadow-[var(--shadow-soft)]">
      <Skeleton className="aspect-[4/4.3] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        <Skeleton className="h-10 rounded-xl" />
        <Skeleton className="h-10 rounded-xl" />
      </div>
    </div>
  );
}
