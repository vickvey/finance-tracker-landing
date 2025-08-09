import { cn } from "@/lib/utils";

export function VerticalBar({
  height = 80,
  width = 24,
  className,
}: {
  height?: number;
  width?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(`bg-gray-500 rounded-full ${className}`)}
      style={{ height, width }}
    ></div>
  );
}
