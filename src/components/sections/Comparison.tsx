"use client";

import { COMPARISON_ROWS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function Comparison() {
  return (
    <section className="section">
      <Container size="default">
        <FadeIn>
          <SectionHeader
            label="Comparison"
            title="Manual search vs LetItApply"
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="card-elevated mt-16 hidden overflow-hidden md:block">
            <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-border bg-surface/50 text-sm">
              <div className="px-6 py-4" />
              <div className="border-l border-border px-6 py-4 text-center font-medium text-secondary">
                Manual search
              </div>
              <div className="border-l border-border bg-primary/5 px-6 py-4 text-center font-semibold text-primary">
                LetItApply
              </div>
            </div>
            {COMPARISON_ROWS.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-[1.2fr_1fr_1fr] text-sm ${
                  i < COMPARISON_ROWS.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="px-6 py-4 font-medium text-heading">
                  {row.feature}
                </div>
                <div className="border-l border-border px-6 py-4 text-center text-secondary">
                  {row.manual}
                </div>
                <div className="border-l border-border bg-primary/[0.03] px-6 py-4 text-center font-medium text-heading">
                  {row.letitapply}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 space-y-3 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="card p-4">
                <p className="text-sm font-medium text-heading">{row.feature}</p>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-surface/50 p-3">
                    <p className="text-xs text-secondary">Manual</p>
                    <p className="mt-1 text-secondary">{row.manual}</p>
                  </div>
                  <div className="rounded-lg border border-primary/15 bg-primary/5 p-3">
                    <p className="text-xs font-medium text-primary">LetItApply</p>
                    <p className="mt-1 font-medium text-heading">{row.letitapply}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
