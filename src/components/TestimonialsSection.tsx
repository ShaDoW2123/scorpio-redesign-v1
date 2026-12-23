"use client";

import { useMemo } from "react";
import { TESTIMONIALS } from "@/data/scorpio";
import {
  ScrollExpandingTestimonials,
  type TestimonialItem,
} from "@/components/motion/ScrollExpandingTestimonials";

export function TestimonialsSection() {
  const expandingTestimonials: TestimonialItem[] = useMemo(
    () =>
      TESTIMONIALS.map((t) => ({
        id: t.id,
        quote: t.quote,
        authorName: t.name,
        roleAndCompany: `${t.organization} · ${t.channel}`,
        projectHref: "#quote",
        projectLabel: "Request a similar campaign",
      })),
    []
  );

  return (
    <ScrollExpandingTestimonials
      id="proof"
      eyebrow="VERIFIED CLIENT FEEDBACK"
      testimonials={expandingTestimonials}
    />
  );
}
