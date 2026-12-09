import Image from "next/image";
export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} unoptimized aria-hidden className={className} />;
}
