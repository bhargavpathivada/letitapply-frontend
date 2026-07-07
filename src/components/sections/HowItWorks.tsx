"use client";

import { HOW_IT_WORKS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section-alt">
      <Container>
        <FadeIn>
          <SectionHeader
            label="How it works"
            title="Up and running in 6 steps"
          />
        </FadeIn>

        <StaggerContainer className="mt-14 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <StaggerItem key={item.step} className="min-w-[260px] snap-start sm:min-w-0">
              <div className="card card-interactive h-full p-5">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
                    {item.step}
                  </span>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-secondary">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
