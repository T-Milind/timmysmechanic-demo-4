'use client';

import React, { useEffect, useState } from 'react';

function pickSlotMinutes() {
  return 25 + Math.floor(Math.random() * 40);
}

function formatSlot(targetMs: number) {
  const d = new Date(targetMs);
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const dayLabel = d.getDate() === new Date().getDate() ? 'Today' : 'Tomorrow';
  return `${dayLabel}, ${h}:${m} ${ampm}`;
}

export default function AvailabilitySection() {
  const [targetMs, setTargetMs] = useState<number | null>(null);
  const [countdown, setCountdown] = useState('');
  const [techs, setTechs] = useState(4);

  useEffect(() => {
    setTargetMs(Date.now() + pickSlotMinutes() * 60000);
    setTechs(3 + Math.floor(Math.random() * 4));
  }, []);

  useEffect(() => {
    if (!targetMs) return;
    const tick = () => {
      const remainMs = targetMs - Date.now();
      if (remainMs <= 0) {
        const nextTarget = Date.now() + pickSlotMinutes() * 60000;
        setTargetMs(nextTarget);
        setTechs(3 + Math.floor(Math.random() * 4));
        return;
      }
      const mins = Math.floor(remainMs / 60000);
      const secs = Math.floor((remainMs % 60000) / 1000);
      setCountdown(`${mins}m ${secs.toString().padStart(2, '0')}s`);
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetMs]);

  return (
    <section id="availability" className="border-b border-border bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grad-border rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="pulse-dot absolute inline-flex h-3 w-3 rounded-full bg-accent" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Next available technician</p>
              <p className="font-display font-bold text-xl sm:text-2xl tabular-nums">
                {targetMs ? formatSlot(targetMs) : 'Today, --:-- --'}
                {countdown && <span className="ml-2 text-sm font-medium text-muted-foreground">in {countdown}</span>}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <div><span className="text-foreground font-bold font-display tabular-nums">{techs}</span> technicians on the road</div>
            <div><span className="text-foreground font-bold font-display">32 min</span> avg. arrival time</div>
            <div className="hidden sm:block"><span className="text-foreground font-bold font-display">92401</span> service zone active</div>
          </div>
        </div>
      </div>
    </section>
  );
}
