import { Skeleton } from "@/components/admin/ui/skeleton";

export default function InquiriesLoading() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-2"><Skeleton className="h-8 w-36" /><Skeleton className="h-4 w-64 max-w-full" /></div>
      <Skeleton className="h-12 rounded-xl" />
      <div className="grid gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
    </div>
  );
}
