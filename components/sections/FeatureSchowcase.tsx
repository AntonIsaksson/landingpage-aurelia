"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { AnimatePresence, Easing, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MotionCard } from "@/components/ui/MotionCard";
import { cn } from "@/lib/cn";
import Image from "next/image";

type Step = {
  key: string;
  title: string;
  description: string;
  bullets: string[];
  imageSrc: string;
};

const easeOut: Easing = [0.16, 1, 0.3, 1];

export function FeatureShowcase() {
  const steps: Step[] = useMemo(
    () => [
      {
        key: "connect",
        title: "Connect your tools",
        description:
          "Bring context together. Aurelia pulls signals from your stack and keeps it clean.",
        bullets: [
          "Slack + Linear + HubSpot",
          "Smart dedupe",
          "Clean timelines",
        ],
        imageSrc: "/connect2.png",
      },
      {
        key: "ask",
        title: "Ask in plain English",
        description:
          "Query your product and revenue reality like you’d ask a teammate — fast, precise, structured.",
        bullets: ["Structured answers", "Citations & sources", "Saved prompts"],
        imageSrc: "/ask2.png",
      },
      {
        key: "act",
        title: "Turn answers into action",
        description:
          "Share decision trails, generate summaries, and push updates back into your workflows.",
        bullets: ["Decision trails", "Auto summaries", "Workflow pushes"],
        imageSrc: "/turn2.png",
      },
    ],
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);

  // We observe each step block to set activeIndex as you scroll
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const handleScroll = () => {
      const els = stepRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!els.length) return;

      const viewportCenter = window.innerHeight / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      els.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - elementCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = idx;
        }
      });

      setActiveIndex(closestIndex);
    };

    handleScroll(); // run once
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const active = steps[activeIndex];

  return (
    <section className="py-36 relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[rgb(var(--accent))]/20 blur-3xl" />
      </div>
      <Container>
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-sm text-[rgb(var(--muted))]">Product tour</p>
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
            A narrative you can feel.
          </h2>
          <p className="text-[rgb(var(--muted))]">
            Scroll through the steps — the interface responds as you go.
          </p>
        </div>

        <div className="grid min-w-0 gap-8 md:grid-cols-2 md:items-start">
          {/* Left: steps */}
          <div className="space-y-8 min-w-0">
            {steps.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={s.key}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  className="scroll-mt-28"
                >
                  <motion.div
                    className={cn(
                      "rounded-3xl border p-6",
                      isActive
                        ? "border-white/20 bg-[rgb(var(--accent))]/10"
                        : "border-white/10 bg-white/[0.03]",
                    )}
                    animate={{
                      opacity: isActive ? 1 : 0.65,
                      y: isActive ? 0 : 2,
                    }}
                    transition={{ duration: 0.5, ease: easeOut }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm">
                        {idx + 1}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-base font-semibold">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-[rgb(var(--muted))]">
                          {s.description}
                        </p>
                        <ul className="mt-3 space-y-1 text-sm text-[rgb(var(--muted))]">
                          {s.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/30" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Right: responsive “screen” */}
          <div className="md:sticky md:top-24 min-w-0">
            <MotionCard className="relative overflow-hidden px-4 py-4 md:px-10 md:py-6">
              <div className="h-[480px] relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={active.key}
                    initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                    transition={{ duration: 1, ease: easeOut }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.imageSrc}
                      alt={active.title}
                      fill
                      priority={activeIndex === 0}
                      className="object-cover"
                      sizes="(min-width: 768px) 820px, 92vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtil overlay för att matcha din dark UI */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
              </div>

              {/* Footer info (som innan) */}
              <div className="mt-4 flex items-center justify-between text-xs text-[rgb(var(--muted))]">
                <span>Live preview</span>
                <span>
                  Step {activeIndex + 1} / {steps.length}
                </span>
              </div>
            </MotionCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
