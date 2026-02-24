"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & {
  asChild?: boolean; // optional om du vill kunna rendera annan tagg senare
};

export function MotionCard({ className, ...props }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
}