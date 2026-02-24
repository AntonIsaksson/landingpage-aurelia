"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, Easing, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MotionCard } from "@/components/ui/MotionCard";
import { MotionButton } from "@/components/ui/MotionButton";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/cn";

const easeOut: Easing = [0.16, 1, 0.3, 1];

type Billing = "monthly" | "yearly";

type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  popular?: boolean;
  description: string;
  features: string[];
};

function PriceNumber({ value }: { value: number }) {
  return (
    <div className="relative h-10 overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: easeOut }}
          className="absolute left-0 top-0 text-4xl font-semibold tracking-tight"
        >
          ${value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function BillingToggle({
  value,
  onChange,
}: {
  value: Billing;
  onChange: (v: Billing) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1">
      {(["monthly", "yearly"] as const).map((v) => {
        const active = v === value;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={cn(
              "relative rounded-full px-4 py-2 text-xs font-medium transition-colors",
              active ? "text-white" : "text-[rgb(var(--muted))] hover:text-white"
            )}
          >
            {active && (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                transition={{ type: "spring", stiffness: 520, damping: 42 }}
              />
            )}
            <span className="relative z-10">
              {v === "monthly" ? "Monthly" : "Yearly"}
            </span>
          </button>
        );
      })}

      <div className="ml-2 hidden items-center gap-2 pr-3 text-xs text-[rgb(var(--muted))] md:flex">
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1">
          Save ~20%
        </span>
      </div>
    </div>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");

  const plans: Plan[] = useMemo(
    () => [
      {
        name: "Starter",
        monthly: 19,
        yearly: 15,
        description: "For personal projects & early validation.",
        features: ["1 workspace", "Basic insights", "Email support"],
      },
      {
        name: "Pro",
        monthly: 49,
        yearly: 39,
        popular: true,
        description: "For teams shipping weekly.",
        features: ["Unlimited workspaces", "Saved prompts", "Decision trails"],
      },
      {
        name: "Enterprise",
        monthly: 129,
        yearly: 99,
        description: "For orgs with compliance needs.",
        features: ["SSO / SAML", "Audit logs", "Custom data retention"],
      },
    ],
    []
  );

  const priceLabel =
    billing === "monthly" ? "/ mo" : "/ mo (billed yearly)";

  return (
    <section className="py-24">
      <Container>
        {/* Header reveal (on scroll) */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
                Pricing
              </h2>
              <p className="text-[rgb(var(--muted))]">
                Simple tiers. Premium experience. Toggle billing to see the value.
              </p>
            </div>

            <BillingToggle value={billing} onChange={setBilling} />
          </div>
        </Reveal>

        {/* Grid reveal + stagger (on scroll) */}
        <Reveal delay={0.05}>
          <Stagger>
            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((p) => {
                const price = billing === "monthly" ? p.monthly : p.yearly;

                return (
                  <StaggerItem key={p.name}>
                    <MotionCard
                      className={cn(
                        "relative p-6",
                        p.popular && "border-white/20 bg-white/[0.07]"
                      )}
                    >
                      {p.popular && (
                        <motion.div
                          layout
                          className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs"
                        >
                          Popular
                        </motion.div>
                      )}

                      <div className="space-y-2">
                        <h3 className="text-base font-semibold">{p.name}</h3>
                        <p className="text-sm text-[rgb(var(--muted))]">
                          {p.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-end gap-2">
                        <PriceNumber value={price} />
                        <div className="pb-1 text-xs text-[rgb(var(--muted))]">
                          {priceLabel}
                        </div>
                      </div>

                      <ul className="mt-6 space-y-2 text-sm text-[rgb(var(--muted))]">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <MotionButton className="w-full">
                          {p.popular ? "Choose Pro" : "Choose"}
                        </MotionButton>

                        <div className="mt-3 text-center text-xs text-[rgb(var(--muted))]">
                          {billing === "yearly" ? "Billed yearly" : "Billed monthly"}
                        </div>
                      </div>
                    </MotionCard>
                  </StaggerItem>
                );
              })}
            </div>
          </Stagger>
        </Reveal>
      </Container>
    </section>
  );
}