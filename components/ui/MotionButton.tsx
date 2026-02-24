"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = Omit<HTMLMotionProps<"button">, "ref"> & {
  variant?: "primary" | "ghost";
};

export function MotionButton({ variant = "primary", className, ...props }: Props) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 35 }}
      className={cn(
        "cursor-pointer inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium",
        "outline-none focus-visible:ring-2 focus-visible:ring-white/20",
        "transition-colors",
        variant === "primary" && "bg-white/10 hover:bg-white/15 border border-white/10",
        variant === "ghost" && "bg-transparent hover:bg-white/5 border border-white/10",
        className
      )}
      {...props}
    />
  );
}