"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TestimonialCard } from "@/components/homepage/testimonial-card";
import type { ReviewListItem } from "@/sanity/types";

const FALLBACK_TESTIMONIALS: Array<{ name: string; role: string; quote: string; initial: string }> = [
  {
    name: "Priya M.",
    role: "Parent of 8-year-old with ADHD",
    quote:
      "For the first time, someone truly understood my son. The team at Divit MindSpace didn't try to 'fix' him—they helped us see his strengths. Now he's thriving.",
    initial: "P",
  },
  {
    name: "Rahul & Sneha K.",
    role: "Parents of 6-year-old with Autism",
    quote:
      "We were so lost before finding Divit MindSpace. The assessment gave us clarity, and the ongoing support has been life-changing for our whole family.",
    initial: "R",
  },
  {
    name: "Anita S.",
    role: "Parent of 10-year-old with learning differences",
    quote:
      "The parent guidance sessions helped me stop feeling guilty and start feeling empowered. I now have real strategies that work for our daily life.",
    initial: "A",
  },
];

function reviewToCard(review: ReviewListItem) {
  const initial = review.name.trim() ? review.name.trim().charAt(0).toUpperCase() : "?";
  return {
    name: review.name,
    role: review.role ?? "",
    quote: review.quote,
    initial,
  };
}

interface TestimonialsSectionProps {
  reviews: ReviewListItem[];
}

export function TestimonialsSection({ reviews }: TestimonialsSectionProps) {
  const top10 = reviews.slice(0, 10);
  const cards = top10.length > 0 ? top10.map(reviewToCard) : FALLBACK_TESTIMONIALS;

  // One carousel for all screen sizes, each review rendered once.
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setActiveIndex(max > 0 ? Math.round((el.scrollLeft / max) * (cards.length - 1)) : 0);
  };

  const scrollByCard = (dir: "prev" | "next") => {
    const el = trackRef.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <section className="py-10 lg:py-14 bg-[#F8F3EA] overflow-hidden">
      {/* Phone: heading, then the rating on one line. Tablet and up: heading left, rating and arrows right. */}
      <div className="container mb-5 md:mb-7 md:flex md:items-end md:justify-between md:gap-6">
        <div>
          <div className="text-black/60 text-[10px] font-bold tracking-widest uppercase mb-2 md:mb-3">
            Parent Stories
          </div>
          <h2 className="text-3xl lg:text-[40px] lg:leading-[1.1] font-bold text-black tracking-tight font-[family-name:var(--font-cormorant)] italic">
            Why Families Trust Us
          </h2>
        </div>
        <div className="mt-3 md:mt-0 flex items-center gap-6 shrink-0">
          <div className="flex items-center gap-2.5 md:flex-col md:items-end md:gap-2">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
              </svg>
              <span className="text-2xl font-serif italic text-[#4A6B53] leading-none" style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}>4.9 / 5</span>
            </div>
            <span className="text-[10px] font-bold text-black/60 uppercase tracking-[0.2em]">Top Rated on Google</span>
          </div>
          <div className="hidden md:flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={activeIndex === 0}
              aria-label="Previous testimonial"
              className="flex w-10 h-10 rounded-full bg-white border border-black/10 shadow-md items-center justify-center text-black/60 hover:text-[#7A9A7D] hover:border-[#7A9A7D]/40 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={activeIndex === cards.length - 1}
              aria-label="Next testimonial"
              className="flex w-10 h-10 rounded-full bg-white border border-black/10 shadow-md items-center justify-center text-black/60 hover:text-[#7A9A7D] hover:border-[#7A9A7D]/40 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className={cn(
            "flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-5 pt-1 pb-8 -mx-4 px-4 scroll-px-4 sm:-mx-8 sm:px-8 sm:scroll-px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            // Soft edge while more reviews are waiting on the right
            activeIndex < cards.length - 1 && "md:[mask-image:linear-gradient(to_right,black_90%,transparent)]"
          )}
        >
          {cards.map((t, i) => (
            <div key={i} className="w-[80vw] sm:w-[380px] flex-shrink-0 snap-center md:snap-start">
              <TestimonialCard {...t} compact className="w-full h-full" />
            </div>
          ))}
        </div>

        {/* Dots in the middle; the link sits under them on phones and at the right edge from tablet up */}
        <div className="flex flex-col items-center gap-3 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <div className="flex justify-center gap-2 md:col-start-2">
            {cards.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? "bg-green w-4" : "bg-black/10 w-1.5"}`}
              />
            ))}
          </div>
          <Link
            href="/reviews"
            className="py-2.5 md:py-1 md:justify-self-end text-sm font-semibold text-[#4A6B53] underline decoration-1 decoration-[#4A6B53]/40 underline-offset-4 hover:decoration-[#4A6B53] active:decoration-[#4A6B53] transition-colors"
          >
            See all reviews
          </Link>
        </div>
      </div>
    </section>
  );
}
