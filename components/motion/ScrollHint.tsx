"use client";

import { motion } from "framer-motion";

export function ScrollHint() {
  return (
    <div className="mt-10 flex items-center gap-3 text-xs text-[rgb(var(--muted))]">
      <span>Scroll</span>
      <div className="relative h-6 w-10 rounded-full border border-white/15 bg-white/5">
        <motion.div
          className="absolute left-1/2 top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-white/60"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
