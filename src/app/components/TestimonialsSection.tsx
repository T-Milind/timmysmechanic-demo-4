'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal';

interface Review {
  quote: string;
  author: string;
  meta: string;
}

const reviews: Review[] = [
  {
    quote: "My battery died in a grocery store parking lot at 9pm. Timmy's had someone there in 35 minutes with a new battery in hand. Never going back to a shop.",
    author: 'Jordan M.',
    meta: 'Battery Replacement · Sedan',
  },
  {
    quote: "Quoted me a flat price for the brake job over the phone, and that's exactly what I paid. No 'oh, we found more issues' upsell at pickup.",
    author: 'Priyanka R.',
    meta: 'Brake Replacement · SUV',
  },
  {
    quote: "Didn't have to take time off work. The mechanic fixed my alternator in the office parking garage while I was in back-to-back meetings.",
    author: 'Derek H.',
    meta: 'Alternator Repair · Truck',
  },
  {
    quote: "11pm, check-engine light, two kids asleep in the back seat. They came to the house so I never had to wake them up or find a sitter.",
    author: 'Angela T.',
    meta: 'Diagnostics · Minivan',
  },
];

const AUTOPLAY_MS = 5500;

function Stars() {
  return (
    <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFB800">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragState = useRef<{ startX: number; dragging: boolean } | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % reviews.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = useCallback((i: number) => {
    setIndex(((i % reviews.length) + reviews.length) % reviews.length);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragState.current = { startX: e.clientX, dragging: true };
    setPaused(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current?.dragging) return;
    setDragOffset(e.clientX - dragState.current.startX);
  };
  const endDrag = () => {
    if (!dragState.current?.dragging) return;
    if (dragOffset < -60) goTo(index + 1);
    else if (dragOffset > 60) goTo(index - 1);
    dragState.current = null;
    setDragOffset(0);
    setPaused(false);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 border-b border-border bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">Drivers Say It Best</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">1,200+ repairs. Zero shop visits.</h2>
        </Reveal>

        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            if (!dragState.current?.dragging) setPaused(false);
          }}
        >
          <div
            className="overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
          >
            <div
              className="flex"
              style={{
                transform: `translateX(calc(${-index * 100}% + ${dragOffset}px))`,
                transition: dragState.current?.dragging ? 'none' : 'transform 420ms cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {reviews.map((r) => (
                <div key={r.author} className="w-full shrink-0 px-1">
                  <div className="bg-card border border-border rounded-2xl p-7 sm:p-8">
                    <Stars />
                    <p className="text-foreground leading-relaxed mb-6 text-lg">&ldquo;{r.quote}&rdquo;</p>
                    <p className="font-display font-bold text-sm">{r.author}</p>
                    <p className="text-xs text-muted-foreground">{r.meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            {reviews.map((r, i) => (
              <button
                key={r.author}
                aria-label={`Show review from ${r.author}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 grad-bg' : 'w-1.5 bg-border'}`}
              />
            ))}
          </div>

          <button
            aria-label="Previous review"
            onClick={() => goTo(index - 1)}
            className="hidden sm:flex absolute top-1/2 -left-14 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border items-center justify-center hover:border-accent/50 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            aria-label="Next review"
            onClick={() => goTo(index + 1)}
            className="hidden sm:flex absolute top-1/2 -right-14 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border items-center justify-center hover:border-accent/50 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
