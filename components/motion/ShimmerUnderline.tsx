"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function ShimmerUnderline({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <span className="pointer-events-none absolute left-0 top-full mt-2 block h-px w-full overflow-hidden bg-white/15">
        <motion.span
          className="block h-px w-1/2 bg-white/60"
          initial={{ x: "-120%" }}
          animate={{ x: "220%" }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </span>
  );
}