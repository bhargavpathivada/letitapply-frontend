"use client";

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlowButton } from "@/components/ui/GlowButton";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTA() {
  return (
    <section id="contact" className="section">
      <Container size="narrow">
        <FadeIn>
          <div className="card-elevated relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/12 via-transparent to-accent/8" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />

            <div className="relative">
              <p className="mb-3 text-sm font-semibold text-primary">
                From ₹199/month
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to land more interviews?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-base text-secondary">
                Pick a plan and start applying automatically today.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <GlowButton href="#pricing" size="lg" className="animate-glow-pulse">
                  View Plans
                  <ArrowRight className="ml-2 h-4 w-4" />
                </GlowButton>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
