"use client";

import { TESTIMONIALS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function Testimonials() {
  return (
    <section className="section section-alt">
      <Container>
        <FadeIn>
          <SectionHeader
            label="Testimonials"
            title="Used by job seekers across India"
          />
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <figure className="card card-interactive flex h-full flex-col p-6 sm:p-7">
                <div className="mb-4 text-primary/40 text-3xl leading-none select-none">
                  &ldquo;
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground sm:text-[15px]">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/25 to-primary/5 text-xs font-semibold text-primary ring-1 ring-primary/20">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-secondary">
                      {testimonial.role}, {testimonial.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
