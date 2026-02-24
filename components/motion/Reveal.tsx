"use client";

import {
  motion,
  type Variants,
  type Easing,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/cn";

const easeOut: Easing = [0.16, 1, 0.3, 1];

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 14 }: Props) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(6px)" },
    show: reduce
      ? { opacity: 1, transition: { duration: 0.2 } }
      : {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: easeOut, delay },
        },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
