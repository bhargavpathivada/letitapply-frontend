"use client";

import { Check } from "lucide-react";
import { WHY_CHOOSE } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function WhyChoose() {
  return (
    <section className="section">
      <Container>
        <FadeIn>
          <SectionHeader
            label="Why LetItApply"
            title="What you get"
            description="Practical advantages over manual job searching."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="card-elevated mx-auto mt-16 max-w-3xl p-6 sm:p-8">
            <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {WHY_CHOOSE.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
