'use client';

import React from 'react';
import Reveal from '@/components/ui/Reveal';
import GlowCard from '@/components/ui/GlowCard';

const services = [
  {
    title: 'Oil Change & Fluids',
    desc: "Full synthetic or conventional, new filter included — done in your driveway in under 30 minutes.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c3 4.5 6 8.2 6 12a6 6 0 0 1-12 0c0-3.8 3-7.5 6-12Z" />
      </svg>
    ),
  },
  {
    title: 'Brake Repair & Replacement',
    desc: 'Pads, rotors, and calipers swapped on-site — no more grinding, no more waiting rooms.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad2)" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </svg>
    ),
  },
  {
    title: 'Engine Diagnostics',
    desc: 'Check-engine light on? We plug in, pinpoint the code, and explain it in plain English.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 12h1.5l1.5-4 2 8 1.5-4H16" />
      </svg>
    ),
  },
  {
    title: 'Battery & Alternator',
    desc: "Dead battery or failing alternator, tested and replaced roadside so you're never stranded.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="16" height="11" rx="1.5" />
        <path d="M19 10h2v5h-2M7 7V5M13 7V5" />
        <path d="M11.8 10 9.5 13.3h2.2L10 16" />
      </svg>
    ),
  },
  {
    title: 'Tune-Ups & Maintenance',
    desc: 'Spark plugs, belts, filters, and fluids — keep it running right without a shop visit.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 2.5-2.5Z" />
      </svg>
    ),
  },
  {
    title: 'Roadside Assistance',
    desc: "Won't start, flat, or stuck on the shoulder — we come to wherever you are, no tow required.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="url(#svcGrad6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 2 20h20L12 3Z" />
        <path d="M12 10v4M12 17h.01" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-28 border-b border-border bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">What We Fix</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">Full-service repair, zero shop visit</h2>
          <p className="mt-4 text-muted-foreground">Every technician rolls out fully equipped — parts, tools, and diagnostics on board.</p>
        </Reveal>

        <svg width="0" height="0" className="absolute">
          <defs>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <linearGradient key={n} id={`svcGrad${n}`} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#FF5A1F" />
                <stop offset="1" stopColor="#FFB800" />
              </linearGradient>
            ))}
          </defs>
        </svg>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <Reveal key={svc.title} delay={i * 60}>
              <GlowCard className="card-hover group bg-card border border-border rounded-2xl p-6 h-full">
                <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-5 group-hover:border-accent/50 transition-colors">
                  {svc.icon}
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{svc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
