"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Container } from "@/components/ui/Container";
import { GlowButton } from "@/components/ui/GlowButton";
import { HeroDashboard } from "@/components/HeroDashboard";

const highlights = [
  { value: "50+", label: "Apps / day" },
  { value: "<5min", label: "Setup" },
  { value: "24/7", label: "Running" },
];

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
      <AnimatedBackground variant="hero" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-xs font-medium text-primary">
                Plans from ₹199/month
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              Apply while you{" "}
              <span className="text-gradient">sleep.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-secondary sm:text-lg"
            >
              LetItApply auto-applies to matching jobs the moment they&apos;re posted.
              Be first in line — without the grind.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <GlowButton href="#pricing" size="lg">
                View Plans — from ₹199
                <ArrowRight className="ml-2 h-4 w-4" />
              </GlowButton>
              <GlowButton href="#features" variant="secondary" size="lg">
                Explore features
              </GlowButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                >
                  <p className="text-xl font-bold tabular-nums text-heading sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="text-xs text-secondary">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Inline pricing peek */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-8 grid grid-cols-2 gap-3"
            >
              {PRICING_PLANS.map((plan) => (
                <a
                  key={plan.name}
                  href="#pricing"
                  className={`group rounded-xl border p-3 transition-all hover:-translate-y-0.5 sm:p-4 ${
                    plan.popular
                      ? "border-primary/40 bg-primary/10 glow-border"
                      : "border-border bg-surface/50 hover:border-white/15"
                  }`}
                >
                  {plan.popular && (
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-primary">
                      Popular
                    </span>
                  )}
                  <p className="text-sm font-semibold text-heading">{plan.name}</p>
                  <p className="mt-0.5 text-lg font-bold text-primary">
                    {plan.price}
                    <span className="text-xs font-normal text-secondary">/mo</span>
                  </p>
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-primary/15 blur-3xl" />
            <HeroDashboard />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#pricing"
            className="flex flex-col items-center gap-1 text-secondary transition-colors hover:text-primary"
          >
            <span className="text-xs">See full pricing</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
