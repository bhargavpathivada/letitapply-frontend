"use client";

import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

const setupItems = [
  "Install and add your resume",
  "Set roles, locations, and skills",
  "Connect email and start automation",
];

const phases = [
  {
    title: "Monitors continuously",
    description: "Scans for newly posted jobs that match your criteria.",
  },
  {
    title: "Applies automatically",
    description: "Submits applications with your resume attached within minutes.",
  },
  {
    title: "Runs in the background",
    description: "No daily manual work — the app handles everything while you prepare.",
  },
];

export function Solution() {
  return (
    <section className="section section-alt">
      <Container>
        <FadeIn>
          <SectionHeader
            label="The solution"
            title="Set it up once. Let it run."
            description="LetItApply is a desktop app that finds relevant openings and applies on your behalf."
          />
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <FadeIn>
            <div className="card-elevated glow-sm p-6 sm:p-8">
              <p className="text-sm font-semibold text-primary">Quick setup</p>
              <ul className="mt-6 space-y-4">
                {setupItems.map((item, i) => (
                  <li key={item} className="flex items-center gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="divider my-8" />

              <div className="flex items-end justify-between rounded-xl border border-primary/15 bg-primary/5 p-5">
                <div>
                  <p className="text-3xl font-semibold tabular-nums text-heading">312</p>
                  <p className="mt-1 text-sm text-secondary">Applications this week</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                  <Check className="h-3 w-3" />
                  Running
                </span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-5">
              {phases.map((phase, i) => (
                <div
                  key={phase.title}
                  className="card card-interactive flex gap-4 p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-sm font-semibold text-primary ring-1 ring-border">
                    {i + 1}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-base font-semibold">{phase.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">
                      {phase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
