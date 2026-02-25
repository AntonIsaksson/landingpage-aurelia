"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { MotionCard } from "@/components/ui/MotionCard";

import { FiLayers, FiZap, FiFileText } from "react-icons/fi";

const features = [
  {
    title: "Unified sources",
    Icon: FiLayers,
  },
  {
    title: "Instant answers",
    Icon: FiZap,
  },
  {
    title: "Decision trails",
    Icon: FiFileText,
  },
];

type ParallaxCardProps = {
  index: number;
  scrollYProgress: MotionValue<number>;
  title: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
};

function ParallaxCard({
  index,
  scrollYProgress,
  title,
  Icon,
}: ParallaxCardProps) {
  const intensity = 30 + index * 55;

  const x = useTransform(scrollYProgress, [0, 1], [intensity, -intensity]);

  return (
    <motion.div style={{ x }}>
      <MotionCard className="group p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Icon
            className="text-white/70 transition-colors duration-300 group-hover:text-[rgb(var(--accent))]"
            size={18}
          />
        </div>

        <h3 className="mt-4 font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-[rgb(var(--muted))]">
          Short, sharp copy that sells the value without fluff.
        </p>
      </MotionCard>
    </motion.div>
  );
}

export function FeatureCardsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden">
      <Container>
        <Reveal>
          <div className="mb-10 max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Built for clarity, speed and trust.
            </h2>
            <p className="text-[rgb(var(--muted))]">
              A product experience that feels premium — because decisions
              should.
            </p>
          </div>
        </Reveal>

        <Stagger>
          <div className="grid gap-20 md:grid-cols-3">
            {features.map(({ title, Icon }, index) => (
              <StaggerItem key={title}>
                <ParallaxCard
                  index={index}
                  scrollYProgress={scrollYProgress}
                  title={title}
                  Icon={Icon}
                />
              </StaggerItem>
            ))}
          </div>
        </Stagger>
      </Container>
    </section>
  );
}
