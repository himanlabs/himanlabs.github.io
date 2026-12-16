import { cn } from "@/lib/utils";
export function Badge({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex items-center rounded-md border bg-muted px-2.5 py-1 text-xs font-medium", className)} {...p} />;
}
