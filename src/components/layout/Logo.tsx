import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ className, markClass = "h-7", wordClass = "text-2xl" }: { className?: string; markClass?: string; wordClass?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image src="/images/Reform_Icon_Outline.png" alt="" width={813} height={1021} className={cn("w-auto", markClass)} />
      <span className={cn("font-black leading-none", wordClass)}>REFORM</span>
    </span>
  );
}
