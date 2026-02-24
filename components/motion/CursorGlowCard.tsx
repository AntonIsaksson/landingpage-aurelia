"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  glowSize?: number; // px
  glowOpacity?: number; // 0..1
};

export function CursorGlowCard({
  className,
  glowSize = 280,
  glowOpacity = 0.22,
  ...props
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const background = useMotionTemplate`
    radial-gradient(${glowSize}px circle at ${mx}px ${my}px,
      rgba(255,255,255,${glowOpacity}),
      transparent 60%)
  `;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn("relative overflow-hidden rounded-3xl", className)}
      {...props}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
        style={{ background }}
      />
      <div className="relative z-10">{props.children}</div>

      {/* Enable glow on hover via group */}
      <style jsx>{`
        div:hover > :global(.pointer-events-none) {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}