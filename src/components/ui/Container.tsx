import { cn } from "@/lib/cn";
export function Container({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-10", className)} {...p} />;
}
