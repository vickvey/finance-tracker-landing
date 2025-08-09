import { cn } from "@/lib/utils";

export function CircleSector({
  size = 100,
  angle = 75,
  className,
}: {
  size?: number;
  angle?: number; // Degrees from 0 to 360
  className?: string;
}) {
  const gradient = `conic-gradient(#3b82f6 0deg ${angle}deg, transparent ${angle}deg 360deg)`;

  return (
    <div
      className={cn("rounded-full", className)}
      style={{
        width: size,
        height: size,
        backgroundImage: gradient,
      }}
    />
  );
}

export function Circle({
  children = <></>,
  height = 20,
  width = 20,
  className,
}: {
  children?: React.ReactNode;
  height?: number;
  width?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-gray-400 rounded-full flex items-center justify-center",
        className
      )}
      style={{ height, width }}
    >
      {children}
    </div>
  );
}
