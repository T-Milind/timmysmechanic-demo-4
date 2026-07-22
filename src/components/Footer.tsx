'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { useWizard } from '@/lib/wizard-context';

export default function Footer() {
  const { openWizard } = useWizard();

  return (
    <footer className="pt-20 pb-28 lg:pb-16 relative overflow-hidden">
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-10 blur-3xl" style={{ background: 'radial-gradient(ellipse,#FF5A1F,transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grad-border rounded-3xl p-8 sm:p-12 text-center mb-16">
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-3">
            Car trouble doesn&apos;t wait. Neither do we.
          </h2>
          <p className="text-muted-foreground mb-7 max-w-lg mx-auto">
            Get a flat-rate quote in under two minutes and get a technician on the way.
          </p>
          <button onClick={openWizard} className="rounded-full px-8 py-4 text-base font-bold text-white cta-primary inline-flex items-center gap-2">
            Book My Mechanic
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={26} />
              <span className="font-display font-bold">Timmy&apos;s Mobile Mechanic</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Flat-rate auto repair that comes to you. No shop, no tow, no runaround.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">Service Area</p>
            <p className="text-sm text-foreground leading-relaxed">
              25-mile radius around downtown &mdash; including Eastside, Riverbend, and Maple Heights. Enter your ZIP at booking to confirm.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">Hours</p>
            <p className="text-sm text-foreground leading-relaxed">
              Mon&ndash;Sun: 6:00 AM &ndash; 11:00 PM
              <br />
              Emergency roadside until midnight
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">Licensing</p>
            <p className="text-sm text-foreground leading-relaxed">
              ASE-Certified Technicians
              <br />
              Fully Licensed &amp; Insured
              <br />
              Mobile Repair Permit #MM-04521
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--smoke)]">
          <p>&copy; 2026 Timmy&apos;s Mobile Mechanic. All rights reserved.</p>
          <a href="tel:+15550102929" className="text-foreground font-semibold hover:text-accent transition-colors">
            (555) 010-2929
          </a>
        </div>
      </div>
    </footer>
  );
}
