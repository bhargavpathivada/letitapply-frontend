"use client";

import { TRUST_STATS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { FadeIn } from "@/components/ui/FadeIn";

export function TrustBanner() {
  return (
    <section className="section-alt py-14 sm:py-16">
      <Container>
        <FadeIn>
          <p className="mb-10 text-center text-sm text-secondary">
            Thousands of applications sent every day by job seekers like you
          </p>
        </FadeIn>
        <div className="card-elevated grid grid-cols-2 gap-6 p-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-border sm:p-8">
          {TRUST_STATS.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <div className="text-center sm:px-6">
                <p className="text-2xl font-semibold tabular-nums text-heading sm:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm text-secondary">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
