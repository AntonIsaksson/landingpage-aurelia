"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pinStartY, setPinStartY] = useState<number>(Number.POSITIVE_INFINITY);

  // Motion values for rotation
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  // Smooth springs
  const srx = useSpring(rx, { stiffness: 420, damping: 32, mass: 0.9 });
  const sry = useSpring(ry, { stiffness: 420, damping: 32, mass: 0.9 });

  const { scrollY } = useScroll();

  const scrollScale = useTransform(scrollY, [0, 1500], [1, 2]);

  const sScale = useSpring(scrollScale, {
    stiffness: 220,
    damping: 30,
    mass: 0.8,
  });

  useEffect(() => {
    const updatePinStart = () => {
      const el = ref.current;
      if (!el) return;

      const headerEl = document.querySelector("header");
      const headerBottom = headerEl
        ? headerEl.getBoundingClientRect().bottom
        : 0;
      const startBeforeHeaderPx = 90;
      const triggerLine = headerBottom + startBeforeHeaderPx;
      const rect = el.getBoundingClientRect();
      const nextPinStartY = window.scrollY + rect.top - triggerLine;

      setPinStartY(Math.max(0, nextPinStartY));

    };

    updatePinStart();
    window.addEventListener("resize", updatePinStart);
    return () => window.removeEventListener("resize", updatePinStart);
  }, []);

  // Scroll normally until image top is near the header, then pin for 500px before release.
  const followAfterPx = 200;
  const delayedFollowY = useTransform(scrollY, (value) => {
    const relative = value - pinStartY;
    if (relative <= 0) return 0;
    return Math.min(relative, followAfterPx);
  });
  const sY = useSpring(delayedFollowY, {
    stiffness: 220,
    damping: 30,
    mass: 0.8,
  });

  // For optional shine
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const shine = useMotionTemplate`
    radial-gradient(280px circle at ${mx}px ${my}px,
      rgba(255,255,255,0.16),
      transparent 60%)
  `;

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    // cursor position for shine
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);

    // tilt calculation
    // center at 0.5, range -0.5..0.5
    const dx = px - 0.5;
    const dy = py - 0.5;

    const MAX = 10; // degrees (8–12 is a sweet spot)
    ry.set(dx * MAX);
    rx.set(-dy * MAX);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      className="relative w-full max-w-[560px]"
      style={{ perspective: "1100px" }}
    >
      {/* Accent glow behind */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[48px] bg-[rgb(var(--accent))]/16 blur-3xl" />

      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileHover={{ scale: 1.07 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={{
          rotateX: srx,
          rotateY: sry,
          scale: sScale,
          y: sY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="relative"
      >
        {/* Shine overlay */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-200"
          style={{ background: shine }}
        />
        {/* Show shine on hover */}
        <div className="group">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100"
            style={{ background: shine }}
          />
        </div>

        <Image
          src="/dashboard2.png"
          alt="Aurelia dashboard preview"
          width={1120}
          height={840}
          style={{ transform: "translateZ(0px)" }}
          priority
          className="h-auto w-full object-contain"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}
