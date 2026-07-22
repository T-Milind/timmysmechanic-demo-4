'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Phone, Navigation, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    title: 'Call or Book Online',
    desc: "Tell us what's wrong and where you are. The quote wizard takes under two minutes.",
    icon: Phone,
  },
  {
    title: 'Technician Dispatched',
    desc: 'A fully-equipped mechanic heads straight to your location — track their ETA live.',
    icon: Navigation,
  },
  {
    title: 'Fixed On-Site',
    desc: "Your car gets fixed right where it's parked. Pay the flat rate we quoted. Drive off.",
    icon: CheckCircle2,
  },
];

// Driven by GSAP's own ticker (not a CSS transition on a toggled inline
// style) so a slow, unmistakable draw is guaranteed rather than dependent
// on paint-timing subtleties.
const LINE_DURATION = 2.5; // seconds
const STEP_COLOR_DURATION = 0.5;

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(SVGSVGElement | null)[]>([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    // A single on/off trigger tied to real viewport visibility, not scroll
    // position math — so it always plays fully regardless of scroll speed,
    // and replays every time the steps scroll back into view.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => setActive(entry.isIntersecting)),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (active) {
      gsap.to(lineRef.current, { width: '100%', duration: LINE_DURATION, ease: 'power2.out', overwrite: true });
      nodeRefs.current.forEach((node, i) => {
        const stepDelay = (i / (steps.length - 1)) * LINE_DURATION;
        gsap.to(node, { borderColor: 'rgba(255,184,0,0.6)', duration: STEP_COLOR_DURATION, delay: stepDelay, overwrite: true });
        gsap.to(iconRefs.current[i], { color: '#FFB800', duration: STEP_COLOR_DURATION, delay: stepDelay, overwrite: true });
      });
    } else {
      gsap.to(lineRef.current, { width: '0%', duration: 0.4, ease: 'power1.out', overwrite: true });
      nodeRefs.current.forEach((node, i) => {
        gsap.to(node, { borderColor: 'var(--border)', duration: 0.3, overwrite: true });
        gsap.to(iconRefs.current[i], { color: 'var(--muted-foreground)', duration: 0.3, overwrite: true });
      });
    }
  }, [active]);

  return (
    <section id="how-it-works" className="py-20 sm:py-28 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">The Process</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">From &ldquo;it won&apos;t start&rdquo; to fixed</h2>
          <p className="mt-4 text-muted-foreground">Three steps. No shop, no tow, no wasted afternoon.</p>
        </div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-9 left-[8%] right-[8%] h-[2px] bg-border">
            <div ref={lineRef} className="h-full grad-bg" style={{ width: '0%' }} />
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="text-center md:text-left">
                  <div
                    ref={(el) => {
                      nodeRefs.current[i] = el;
                    }}
                    className="mx-auto md:mx-0 w-[72px] h-[72px] rounded-2xl bg-card border flex items-center justify-center mb-6 relative z-10"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <Icon
                      ref={(el) => {
                        iconRefs.current[i] = el;
                      }}
                      size={28}
                      strokeWidth={1.75}
                      style={{ color: 'var(--muted-foreground)' }}
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
