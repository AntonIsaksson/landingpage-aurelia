"use client";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { MagneticWrap } from "@/components/motion/MagneticWrap";
import { MotionButton } from "@/components/ui/MotionButton";
import { HeroVisual } from "@/components/sections/HeroVisual";

export function HeroSection() {
  return (
    <section className="relative py-24 md:py-28">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-120px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[rgb(var(--accent))]/25 blur-3xl" />
        <div className="absolute right-[-140px] top-20 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
        <div className="noise" />
      </div>

      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Left */}
          <div className="space-y-6">
            <Reveal>
              <p className="text-sm text-[rgb(var(--muted))]">
                AI insights for teams that move fast
              </p>
            </Reveal>

            <SplitText
              text="Turn messy data into decisions — instantly."
              className="text-4xl font-semibold tracking-tight md:text-6xl"
            />

            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-[rgb(var(--muted))] md:text-lg">
                Aurelia is a premium insight layer for modern SaaS teams.
                Connect your tools, ask questions, get answers you can trust.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-3">
                <MagneticWrap className="inline-block">
                  <MotionButton>Start free</MotionButton>
                </MagneticWrap>
                <MotionButton variant="ghost">See how it works</MotionButton>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-xs text-[rgb(var(--muted))]">
                No credit card • Setup in 5 minutes
              </p>
            </Reveal>
          </div>

          {/* Right */}
          <Reveal delay={0.1}>
            <div className="flex justify-center md:justify-end">
              <HeroVisual />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
