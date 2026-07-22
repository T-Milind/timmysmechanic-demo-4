'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useWizard } from '@/lib/wizard-context';

const START_ANGLE = -125;
const END_ANGLE = 95;
const RADIUS = 150;
const CENTER = 200;

// Shared by ticks, the arc path, and the needle so all three always agree on
// what a given angle means — 0deg = north, positive = clockwise.
function polar(angleDeg: number, r: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: CENTER + r * Math.cos(rad), y: CENTER + r * Math.sin(rad) };
}

function describeArc(startAngle: number, endAngle: number, r: number) {
  // Path must start at startAngle and sweep clockwise to endAngle — the same
  // direction the needle rotates — since the stroke-dashoffset draw-in always
  // reveals from the path's start point forward, not its end point.
  const start = polar(startAngle, r);
  const end = polar(endAngle, r);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

// Ticks on its own 2.6s interval, isolated so that re-render doesn't force
// React to reconcile the whole hero tree (gauge SVG included) every tick.
function DispatchBadge() {
  const [distance, setDistance] = useState(4.8);

  useEffect(() => {
    const distTimer = setInterval(() => {
      setDistance((d) => {
        const next = d - 0.3 - Math.random() * 0.4;
        return next < 0.4 ? 4.8 : Number(next.toFixed(1));
      });
    }, 2600);
    return () => clearInterval(distTimer);
  }, []);

  return (
    <div className="absolute -bottom-3 -right-2 sm:right-4 bg-card border border-border rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3">
      <span className="w-2.5 h-2.5 rounded-full bg-accent pulse-dot shrink-0" />
      <div className="leading-tight">
        <p className="text-xs text-muted-foreground">Technician en route</p>
        <p className="text-sm font-bold font-display tabular-nums">{distance.toFixed(1)} mi away</p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const needleRef = useRef<SVGGElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const ringsWrapRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const [eta, setEta] = useState('Calculating ETA…');
  const { openWizard } = useWizard();

  const ticks = Array.from({ length: 11 }, (_, i) => START_ANGLE + i * ((END_ANGLE - START_ANGLE) / 10));

  useEffect(() => {
    const rings = ringsWrapRef.current;
    const created: HTMLDivElement[] = [];

    // gsap.context() lets cleanup fully revert every tween's inline styles,
    // so React Strict Mode's mount→cleanup→mount in dev replays cleanly from
    // the same known starting angle instead of jumping from a killed mid-tween value.
    const ctx = gsap.context(() => {
      // Draw the arc using its own measured length rather than a guessed
      // constant, so "fully drawn" always matches the path's real -125..95 span.
      const arcLength = arcRef.current?.getTotalLength() ?? 0;
      gsap.set(arcRef.current, { strokeDasharray: arcLength, strokeDashoffset: arcLength });

      const tl = gsap.timeline({ delay: 0.15 });
      tl.to(arcRef.current, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' }, 0)
        .fromTo(
          needleRef.current,
          { rotate: START_ANGLE, svgOrigin: `${CENTER} ${CENTER}` },
          {
            rotate: 95,
            duration: 1.6,
            ease: 'power2.out',
            svgOrigin: `${CENTER} ${CENTER}`,
            onComplete: () => setEta('Avg. arrival: 32 min'),
          },
          0
        )
        .fromTo(
          gsap.utils.toArray(introRef.current?.children ?? []),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' },
          0.1
        );

      if (rings) {
        [0, 1, 2].forEach((i) => {
          const ring = document.createElement('div');
          ring.className = 'absolute inset-0 rounded-full border';
          ring.style.borderColor = 'rgba(255,184,0,0.18)';
          rings.appendChild(ring);
          created.push(ring);
          gsap.fromTo(
            ring,
            { scale: 0.6, opacity: 0.7 },
            { scale: 1.15, opacity: 0, duration: 2.6, repeat: -1, delay: i * 0.85, ease: 'power1.out' }
          );
        });
      }
    });

    return () => {
      ctx.revert();
      created.forEach((el) => el.remove());
    };
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden border-b border-border pt-16">
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle,#FF5A1F,transparent 70%)' }} />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle,#FFB800,transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-14 items-center">
        <div ref={introRef}>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-dot" />
            Mobile repair &middot; No tow truck needed
          </div>
          <h1 className="font-display font-bold text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[3.6rem] tracking-tight">
            The shop drives to
            <br />
            <span className="grad-text">your driveway.</span>
            <br />
            Not the other way around.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Oil changes, brakes, diagnostics, batteries, and roadside fixes — handled at your home, your office, or the shoulder of the highway. One flat-rate price, quoted before we touch a bolt.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={openWizard}
              className="w-full sm:w-auto rounded-full px-7 py-4 text-base font-bold text-white cta-primary flex items-center justify-center gap-2"
            >
              Book My Mechanic
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
            <a href="tel:+15550102929" className="w-full sm:w-auto text-center rounded-full border border-border px-7 py-4 text-base font-semibold text-foreground hover:border-accent/50 transition-colors">
              Call (555) 010-2929
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              4.9&#9733; from 1,200+ drivers
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              ASE-certified technicians
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              Flat-rate, no surprise fees
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center select-none" aria-hidden="true">
          <div className="relative w-full max-w-[420px] aspect-square">
            <div ref={ringsWrapRef} className="absolute inset-0" />

            <svg viewBox="0 0 400 400" className="relative w-full h-full">
              <defs>
                <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#FF5A1F" />
                  <stop offset="1" stopColor="#FFB800" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="176" fill="var(--secondary)" stroke="var(--border)" strokeWidth="1" />
              <circle cx="200" cy="200" r={RADIUS} fill="none" stroke="var(--border)" strokeWidth="14" />
              <path
                ref={arcRef}
                d={describeArc(START_ANGLE, END_ANGLE, RADIUS)}
                fill="none"
                stroke="url(#gaugeGrad)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <g stroke="rgba(255,255,255,0.25)" strokeWidth="2">
                {ticks.map((angle, i) => {
                  const a = polar(angle, 128);
                  const b = polar(angle, 140);
                  return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
                })}
              </g>
              <g ref={needleRef} transform={`rotate(${START_ANGLE} ${CENTER} ${CENTER})`}>
                <line x1="200" y1="200" x2="200" y2="80" stroke="#F5F5F7" strokeWidth="4" strokeLinecap="round" />
                <line x1="200" y1="200" x2="200" y2="80" stroke="#FFB800" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
              </g>
              <circle cx="200" cy="200" r="14" fill="var(--background)" stroke="url(#gaugeGrad)" strokeWidth="3" />

              <text x="200" y="255" textAnchor="middle" fill="#F5F5F7" fontFamily="var(--font-display)" fontWeight="700" fontSize="15" letterSpacing="1.5">
                DISPATCH READY
              </text>
              <text x="200" y="280" textAnchor="middle" fill="var(--muted-foreground)" fontFamily="var(--font-sans)" fontSize="12">
                {eta}
              </text>
            </svg>

            <DispatchBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
