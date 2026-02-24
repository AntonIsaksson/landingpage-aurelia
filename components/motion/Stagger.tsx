"use client";

import { Easing, motion, type Variants } from "framer-motion";

const easeOut: Easing = [0.16, 1, 0.3, 1];

export function Stagger({
  children,
  delayChildren = 0.1,
  staggerChildren = 0.08,
}: {
  children: React.ReactNode;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  const parent: Variants = {
    hidden: {},
    show: {
      transition: { delayChildren, staggerChildren },
    },
  };

  return (
    <motion.div
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children }: { children: React.ReactNode }) {
  const item: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };

  return <motion.div variants={item}>{children}</motion.div>;
}