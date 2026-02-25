import { type HTMLMotionProps } from "framer-motion";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { MotionButton } from "@/components/ui/MotionButton";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/motion/Reveal";

import { SplitText } from "@/components/motion/SplitText";
import { Container } from "@/components/ui/Container";

import { FeatureShowcase } from "@/components/sections/FeatureSchowcase";
import { PricingSection } from "@/components/sections/PricingSection";

import { MagneticWrap } from "@/components/motion/MagneticWrap";
import { ShimmerUnderline } from "@/components/motion/ShimmerUnderline";
import { TrustedLogos } from "@/components/sections/TrustedLogos";
import { FeatureCardsSection } from "@/components/sections/FeatureCardsSection";
import { HeroSection } from "@/components/sections/HeroSection";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & {
  asChild?: boolean; // optional om du vill kunna rendera annan tagg senare
};

export default function Home({}: Props) {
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

      <HeroSection />

      {/* Logos */}
      <TrustedLogos />

      {/* Features */}
      <FeatureCardsSection />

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
              (c) {new Date().getFullYear()} Aurelia. Built for your portfolio.
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
