"use client";

import { FEATURES } from "@/lib/constants";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <section id="features" className="section relative">
      <AnimatedBackground />
      <Container>
        <FadeIn>
          <SectionHeader
            label="Features"
            title="Built to apply faster than everyone else"
            description="Every feature exists for one reason — get you interviews."
          />
        </FadeIn>

        <StaggerContainer className="mt-14 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <StaggerItem
              key={feature.title}
              className={cn(i === 0 && "sm:col-span-2 lg:row-span-2")}
            >
              <div
                className={cn(
                  "card card-interactive group flex h-full gap-4 p-5 sm:p-6",
                  i === 0 && "flex-col sm:flex-row lg:flex-col"
                )}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 ring-1 ring-primary/20 transition-all group-hover:ring-primary/40">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {feature.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
