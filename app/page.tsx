import { type HTMLMotionProps } from "framer-motion";
import { HeroVisual } from "@/components/sections/HeroVisual";
import {
  SiGoogle,
  SiStripe,
  SiNotion,
  SiVercel,
  SiGithub,
  SiLinkedin,
} from "react-icons/si";
import { FiLayers, FiZap, FiFileText } from "react-icons/fi";
import { MotionButton } from "@/components/ui/MotionButton";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

import { SplitText } from "@/components/motion/SplitText";
import { ScrollHint } from "@/components/motion/ScrollHint";
import { Container } from "@/components/ui/Container";

import { FeatureShowcase } from "@/components/sections/FeatureSchowcase";
import { PricingSection } from "@/components/sections/PricingSection";

import { MagneticWrap } from "@/components/motion/MagneticWrap";
import { CursorGlowCard } from "@/components/motion/CursorGlowCard";
import { ShimmerUnderline } from "@/components/motion/ShimmerUnderline";
import { TrustedLogos } from "@/components/sections/TrustedLogos";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & {
  asChild?: boolean; // optional om du vill kunna rendera annan tagg senare
};

export default function Home({}: Props) {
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

  return (
    <main className="min-h-screen">
      {/* Base background (subtil) */}
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgb(var(--bg))]/70 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="text-sm font-semibold tracking-wide">AURELIA</div>
            <div className="flex items-center gap-3">
              <MotionButton variant="ghost">Docs</MotionButton>
              <MotionButton>Request demo</MotionButton>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero (cinematic) */}
      <section className="relative overflow-hidden py-24 md:py-28">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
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

              {/* <Reveal delay={0.25}>
                <ScrollHint />
              </Reveal> */}
            </div>

            {/* Right (mock screen) */}
            <Reveal delay={0.1}>
              <div className="flex justify-center md:justify-end">
                <HeroVisual />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Logos */}
      <TrustedLogos />

      {/* Features */}
      <section className="py-20">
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
            <div className="grid gap-4 md:grid-cols-3">
              {features.map(({ title, Icon }) => (
                <StaggerItem key={title}>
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
                </StaggerItem>
              ))}
            </div>
          </Stagger>
        </Container>
      </section>

      {/* Wow Section */}
      <FeatureShowcase />

      {/* Pricing */}
      <PricingSection />

      {/* Footer CTA */}
      <section className="py-20">
        <Container>
          <Reveal>
            <MotionCard className="p-10 text-center">
              <h2 className="text-2xl font-semibold md:text-3xl">
                Ready to ship{" "}
                <ShimmerUnderline>smarter decisions</ShimmerUnderline>?
              </h2>
              <p className="mt-3 text-[rgb(var(--muted))]">
                Launch your insight layer in minutes.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <MotionButton>Start free</MotionButton>
                <MotionButton variant="ghost">Request demo</MotionButton>
              </div>
            </MotionCard>

            <div className="mt-10 text-center text-xs text-[rgb(var(--muted))]">
              © {new Date().getFullYear()} Aurelia. Built for your portfolio.
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
