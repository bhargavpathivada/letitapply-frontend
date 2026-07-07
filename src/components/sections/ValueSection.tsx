"use client";

import { PROBLEMS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { Check } from "lucide-react";

const wins = [
  "Applies within minutes of a job posting",
  "AI-written emails with your resume attached",
  "Runs 24/7 — zero daily effort",
];

export function ValueSection() {
  return (
    <section className="section section-alt">
      <Container>
        <FadeIn>
          <SectionHeader
            label="Why switch"
            title="Stop applying manually"
            description="The old way is slow. LetItApply handles the repetitive work."
          />
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <StaggerContainer className="grid gap-3 sm:grid-cols-2">
            {PROBLEMS.slice(0, 4).map((problem) => (
              <StaggerItem key={problem.title}>
                <div className="card rounded-xl p-4">
                  <p className="text-sm font-medium text-heading">{problem.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    {problem.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.15}>
            <div className="card-elevated flex h-full flex-col justify-center p-6 sm:p-8">
              <p className="text-sm font-semibold text-primary">With LetItApply</p>
              <ul className="mt-5 space-y-4">
                {wins.map((win) => (
                  <li key={win} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </span>
                    <span className="text-sm text-foreground">{win}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
