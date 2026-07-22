'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Reveal from '@/components/ui/Reveal';

interface Row {
  label: string;
  shop: string;
  shopPct: number;
  timmys: string;
  timmysPct: number;
}

const rows: Row[] = [
  {
    label: 'Time',
    shop: '2–4 hours, plus a tow to get there',
    shopPct: 90,
    timmys: '30–45 min average arrival, fixed on-site',
    timmysPct: 25,
  },
  {
    label: 'Cost',
    shop: 'Diagnostic fee + shop rate + tow charge',
    shopPct: 85,
    timmys: 'One flat rate, quoted before work starts',
    timmysPct: 35,
  },
  {
    label: 'Hassle',
    shop: 'Arrange a ride, wait in a lobby, come back later',
    shopPct: 95,
    timmys: 'Stay home, stay at work — we bring the shop to you',
    timmysPct: 15,
  },
];

// A slow, unmistakable 2.5s fill. Driven by GSAP's own ticker (not a CSS
// transition on a toggled inline style) so it's guaranteed to actually
// animate over that time rather than depend on paint-timing subtleties.
const FILL_DURATION = 2.5;
const FILL_DELAY = 0.4;

function Bar({ target, active, gradient }: { target: number; active: boolean; gradient: boolean }) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    if (active) {
      gsap.to(el, { width: `${target}%`, duration: FILL_DURATION, delay: FILL_DELAY, ease: 'power2.out', overwrite: true });
    } else {
      gsap.to(el, { width: '0%', duration: 0.4, ease: 'power1.out', overwrite: true });
    }
  }, [active, target]);

  return (
    <div className="mt-3 h-2 rounded-full bg-background overflow-hidden">
      <div ref={fillRef} className={`h-full rounded-full ${gradient ? 'grad-bg' : 'bg-[var(--smoke)]'}`} style={{ width: '0%' }} />
    </div>
  );
}

function CompareRow({ row, delay }: { row: Row; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // One observer drives both the fade-in and the two bars below, so the
    // fill can never race ahead of (or hide behind) the row's own reveal.
    // No disconnect() — resetting on exit lets the row replay every time it
    // scrolls back into view instead of only ever animating once.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setActive(entry.isIntersecting));
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid sm:grid-cols-[1fr_auto_1fr] gap-4 items-center bg-card rounded-2xl border border-border p-5 sm:p-6 transition-all duration-700 ease-out"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? 'translateY(0)' : 'translateY(28px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{row.label}</p>
        <p className="font-display font-semibold">{row.shop}</p>
        <Bar target={row.shopPct} active={active} gradient={false} />
      </div>
      <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border text-muted-foreground text-xs font-bold">
        VS
      </div>
      <div>
        <p className="text-xs text-accent uppercase tracking-wider mb-1">{row.label}</p>
        <p className="font-display font-semibold">{row.timmys}</p>
        <Bar target={row.timmysPct} active={active} gradient={true} />
      </div>
    </div>
  );
}

export default function ComparisonSection() {
  return (
    <section className="py-20 sm:py-28 border-b border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">The Comparison</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">Shop visit vs. Timmy&apos;s</h2>
          <p className="mt-4 text-muted-foreground">Same repair. Wildly different afternoon.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto mb-8 text-center">
          <div className="text-muted-foreground font-semibold text-sm uppercase tracking-wide">Traditional Shop</div>
          <div className="grad-text font-bold text-sm uppercase tracking-wide">Timmy&apos;s Mobile Mechanic</div>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {rows.map((row, i) => (
            <CompareRow key={row.label} row={row} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
