"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

import {
  SiGoogle,
  SiStripe,
  SiNotion,
  SiVercel,
  SiGithub,
  SiLinkedin,
} from "react-icons/si";

export function TrustedLogos() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Track scroll progress relative to this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Map progress (0..1) to x translation.
  // 0 -> left, 1 -> right (feels like “down scroll moves right”)
  const x = useTransform(scrollYProgress, [0, 1], [-44, 44]);

  return (
    <section ref={sectionRef} className="py-14 overflow-hidden">
      <Container>
        <Reveal>
          <div className="text-center text-xs tracking-wide text-[rgb(var(--muted))]">
            Trusted by teams at
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          {/* motion wrapper that scrubs with scroll */}
          <motion.div style={{ x }} className="mt-8">
            <div className="grid grid-cols-2 gap-y-6 md:grid-cols-6">
              {[
                SiGoogle,
                SiStripe,
                SiNotion,
                SiVercel,
                SiGithub,
                SiLinkedin,
              ].map((Icon, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center opacity-60 transition-all duration-300 hover:opacity-100"
                >
                  <Icon
                    size={28}
                    className="text-white/70 transition-colors duration-300 hover:text-white"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}