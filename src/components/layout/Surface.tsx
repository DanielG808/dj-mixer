import { cn } from "@/src/lib/utils/cn";

type SurfaceProps = React.ComponentProps<"div"> & {
  children: React.ReactNode;
  className?: string;
};

export default function Surface({
  children,
  className,
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn(
        "border border-white/15 bg-white/5 p-6 rounded-md",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
