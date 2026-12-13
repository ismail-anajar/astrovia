import { Skeleton } from "@/components/admin/ui/skeleton";

export default function ServicesLoading() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="grid gap-2"><Skeleton className="h-8 w-36" /><Skeleton className="h-4 w-64 max-w-full" /></div>
        <div className="flex gap-2"><Skeleton className="h-9 w-28" /><Skeleton className="h-9 w-28" /></div>
      </div>
      <Skeleton className="h-12 rounded-xl" />
      <div className="grid gap-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
    </div>
  );
}
