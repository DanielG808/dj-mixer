"use client";

import { cn } from "@/src/lib/utils/cn";
import { AnimatePresence, motion } from "framer-motion";

type SurfaceProps = React.ComponentProps<typeof motion.div> & {
  children: React.ReactNode;
  className?: string;
  show?: boolean;
};

export default function Surface({
  children,
  className,
  show = true,
  ...props
}: SurfaceProps) {
  return (
    <AnimatePresence mode="wait">
      {show ? (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={cn(
            "rounded-md border border-white/15 bg-white/5 p-6",
            className,
          )}
          {...props}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
