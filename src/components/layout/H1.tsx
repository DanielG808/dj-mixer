import { cn } from "@/src/lib/utils/cn";

type H1Props = {
  children: React.ReactNode;
  className?: string;
};

export default function H1({ children, className }: H1Props) {
  return (
    <h1
      className={cn(
        "font-(family-name:--font-audiowide) text-5xl tracking-tight text-white sm:text-6xl",
        className,
      )}
    >
      {children}
    </h1>
  );
}
