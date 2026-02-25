"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { MotionButton } from "@/components/ui/MotionButton";

const HIDE_AFTER_PX = 100;
const SCROLL_DELTA_THRESHOLD = 2;

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? latest;
    const delta = latest - previous;

    if (latest <= HIDE_AFTER_PX) {
      setHidden((prev) => (prev ? false : prev));
      return;
    }

    if (Math.abs(delta) < SCROLL_DELTA_THRESHOLD) return;

    const shouldHide = delta > 0;
    setHidden((prev) => (prev === shouldHide ? prev : shouldHide));
  });

  return (
    <motion.header
      className={`sticky top-0 z-50 border-b border-white/10 bg-[rgb(var(--bg))]/70 backdrop-blur ${
        hidden ? "pointer-events-none" : ""
      }`}
      initial={false}
      animate={hidden ? "hidden" : "visible"}
      variants={
        reduceMotion
          ? {
              hidden: { y: 0, opacity: 1 },
              visible: { y: 0, opacity: 1 },
            }
          : {
              hidden: { y: -96, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }
      }
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 1, ease: [0.22, 1, 0.36, 1] }
      }
      style={{ willChange: "transform, opacity" }}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="text-sm font-semibold tracking-wide">AURELIA</div>
          <div className="flex items-center gap-3">
            <MotionButton variant="ghost">Docs</MotionButton>
            <MotionButton>Request demo</MotionButton>
          </div>
        </div>
      </Container>
    </motion.header>
  );
}
