"use client";

import {
  Clock,
  EyeOff,
  Repeat,
  Timer,
  TrendingDown,
} from "lucide-react";
import { PROBLEMS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

const icons = [Repeat, EyeOff, Timer, Clock, TrendingDown];

export function Problem() {
  return (
    <section className="section">
      <Container>
        <FadeIn>
          <SectionHeader
            label="The problem"
            title="Job hunting takes more time than it should"
            description="Most of your week goes into repetitive applications instead of interview preparation."
          />
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-4 sm:grid-cols-2">
          {PROBLEMS.map((problem, i) => {
            const Icon = icons[i];
            const isLast = i === PROBLEMS.length - 1;
            return (
              <StaggerItem
                key={problem.title}
                className={
                  isLast ? "sm:col-span-2 sm:max-w-lg sm:justify-self-center sm:w-full" : ""
                }
              >
                <div className="card card-interactive flex h-full gap-4 p-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface ring-1 ring-border">
                    <Icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">{problem.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
