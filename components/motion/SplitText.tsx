"use client";

import { Easing, motion, useReducedMotion } from "framer-motion";

const easeOut: Easing = [0.16, 1, 0.3, 1];

type Props = {
  text: string;
  className?: string;
  delay?: number;
};

export function SplitText({ text, className, delay = 0 }: Props) {
  const words = text.split(" ");
  const reduce = useReducedMotion();
  if (reduce) {
    return <h1 className={className}>{text}</h1>;
  }
  return (
    <motion.h1
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-top">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "120%", opacity: 0, filter: "blur(6px)" },
              show: {
                y: "0%",
                opacity: 1,
                filter: "blur(0px)",
                transition: { duration: 0.75, ease: easeOut },
              },
            }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}
