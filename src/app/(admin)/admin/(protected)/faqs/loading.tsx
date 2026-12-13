import { Skeleton } from "@/components/admin/ui/skeleton";

export default function FaqsLoading() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="grid gap-2"><Skeleton className="h-8 w-28" /><Skeleton className="h-4 w-56 max-w-full" /></div>
        <Skeleton className="h-9 w-24" />
      </div>
      <div className="grid gap-3">{Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
    </div>
  );
}
