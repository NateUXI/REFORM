import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLHeadingElement> & { as?: "h1" | "h2" | "h3"; size?: "display" | "headline" | "title" };
const sizes = { display: "text-display", headline: "text-headline", title: "text-title" };

export function Heading({ as: Tag = "h2", size = "headline", className, ...p }: Props) {
  return <Tag className={cn("font-black uppercase tracking-heading text-balance", sizes[size], className)} {...p} />;
}
