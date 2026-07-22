'use client';

import React from 'react';
import Reveal from '@/components/ui/Reveal';
import CountUp from '@/components/ui/CountUp';

const tiers = [
  { price: 89, label: 'Oil Change' },
  { price: 149, label: 'Battery Replacement' },
  { price: 219, label: 'Brake Pads (per axle)' },
  { price: 79, label: 'Diagnostic Visit', note: 'Waived if you book the repair' },
];

const bullets = [
  {
    title: 'Flat-rate pricing',
    desc: 'quoted before any tool touches your car',
    icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  },
  {
    title: 'No hidden fees',
    desc: 'the number on the quote is the number you pay',
    icon: <><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></>,
  },
  {
    title: 'No trip charge',
    desc: 'the drive to you is already baked into the quote',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">No Surprises</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">One price. Quoted upfront.</h2>
          <p className="mt-4 text-muted-foreground">We confirm your price after a quick on-site look — never after the work is already done.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-10">
          {tiers.map((t, i) => (
            <Reveal key={t.label} delay={i * 60}>
              <div className="bg-card border border-border rounded-2xl p-6 h-full">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Starting at</p>
                <p className="font-display font-bold text-3xl grad-text mb-1">
                  <CountUp target={t.price} prefix="$" duration={1.2} />
                </p>
                <p className="text-sm font-semibold">{t.label}</p>
                {t.note && <p className="text-xs text-muted-foreground mt-1">{t.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto text-center">
          {bullets.map((b, i) => (
            <Reveal key={b.title} delay={i * 60} className="flex flex-col items-center gap-2 px-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={`url(#priceGrad${i})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <defs>
                  <linearGradient id={`priceGrad${i}`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#FF5A1F" />
                    <stop offset="1" stopColor="#FFB800" />
                  </linearGradient>
                </defs>
                {b.icon}
              </svg>
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">{b.title}</span> — {b.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
