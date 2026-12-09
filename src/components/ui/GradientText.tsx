import { cn } from "@/lib/cn";

const from = {
  blue: "",
  green: "[--gradient-from:var(--color-reform-green)] [--gradient-to:var(--color-reform-blue)]",
};
const axis = { y: "[--gradient-angle:180deg]", x: "[--gradient-angle:90deg]" };

/** Brand-gradient text. `from` picks the starting color, `axis` the direction. */
export function GradientText({ from: f = "blue", axis: a = "x", className, children }: {
  from?: keyof typeof from; axis?: keyof typeof axis; className?: string; children: React.ReactNode;
}) {
  return <span className={cn("text-brand-gradient -mx-[0.08em] px-[0.08em]", from[f], axis[a], className)}>{children}</span>;
}
