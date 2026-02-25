import { MotionButton } from "@/components/ui/MotionButton";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/motion/Reveal";

import { Container } from "@/components/ui/Container";

import { FeatureShowcase } from "@/components/sections/FeatureSchowcase";
import { PricingSection } from "@/components/sections/PricingSection";

import { ShimmerUnderline } from "@/components/motion/ShimmerUnderline";
import { TrustedLogos } from "@/components/sections/TrustedLogos";
import { FeatureCardsSection } from "@/components/sections/FeatureCardsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SiteHeader } from "@/components/sections/SiteHeader";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Base background (subtil) */}
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      </div>

      {/* Nav */}
      <SiteHeader />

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
