"use client";

import { useState } from "react";
import { Check, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/lib/constants";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { PurchaseModal } from "@/components/purchase/PurchaseModal";
import { Container } from "@/components/ui/Container";
import { GlowButton } from "@/components/ui/GlowButton";
import { FadeIn } from "@/components/ui/FadeIn";
import type { PlanType } from "@/lib/plans";
import { cn } from "@/lib/utils";

const PLAN_MAP: Record<string, PlanType> = {
  "DIY Plan": "diy",
  "Done For You": "done_for_you",
};

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);

  return (
    <>
      <section id="pricing" className="relative scroll-mt-20 py-20 sm:py-28">
        <AnimatedBackground variant="pricing" />

        <Container size="default" className="relative">
          <FadeIn>
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
              >
                <Zap className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary">
                  Start today — cancel anytime
                </span>
              </motion.div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Pick your plan
              </h2>
              <p className="mx-auto mt-3 max-w-md text-base text-secondary">
                Pay via UPI, upload screenshot — we verify and activate within hours.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {PRICING_PLANS.map((plan, i) => {
              const planKey = PLAN_MAP[plan.name];
              return (
                <FadeIn key={plan.name} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 sm:p-8",
                      plan.popular
                        ? "border-primary/50 bg-gradient-to-b from-primary/15 via-card to-card glow-border lg:scale-[1.03]"
                        : "card-elevated card-interactive bg-card"
                    )}
                  >
                    {plan.popular && (
                      <>
                        <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
                        <span className="relative mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-xs font-bold text-white shadow-lg shadow-primary/30">
                          <Zap className="h-3 w-3" />
                          MOST POPULAR
                        </span>
                      </>
                    )}

                    <div className="relative">
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      <p className="mt-1 text-sm text-secondary">{plan.description}</p>
                    </div>

                    <div className="relative mt-6 flex items-end gap-1">
                      <span className="text-5xl font-bold tabular-nums tracking-tight text-heading">
                        {plan.price}
                      </span>
                      <span className="mb-1.5 text-secondary">{plan.period}</span>
                    </div>

                    <ul className="relative mt-8 flex-1 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                            <Check className="h-3 w-3 text-primary" />
                          </span>
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <GlowButton
                      onClick={() => setSelectedPlan(planKey)}
                      variant={plan.popular ? "primary" : "secondary"}
                      className={cn("relative mt-8 w-full", plan.popular && "animate-glow-pulse")}
                      size="lg"
                    >
                      {plan.cta}
                    </GlowButton>
                  </motion.div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.3}>
            <p className="mt-8 text-center text-sm text-secondary">
              Pay via UPI · Upload screenshot · Verified by our team ·{" "}
              <a href="mailto:letitapply@gmail.com" className="text-primary hover:underline">
                letitapply@gmail.com
              </a>
            </p>
          </FadeIn>
        </Container>
      </section>

      <PurchaseModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </>
  );
}
