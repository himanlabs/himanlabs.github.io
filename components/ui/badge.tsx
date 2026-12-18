import { cn } from "@/lib/utils";
export function Badge({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex items-center rounded-md border bg-muted/70 px-2 py-0.5 font-mono text-xs text-muted-foreground", className)} {...p} />;
}
