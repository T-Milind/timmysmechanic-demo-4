'use client';

import React, { useEffect, useState } from 'react';
import { useWizard } from '@/lib/wizard-context';

const problems = ["Won't Start", 'Brakes', 'Check Engine Light', 'Oil Change / Maintenance', 'Battery / Alternator', 'Something Else'];
const vehicles = ['Sedan', 'SUV / Crossover', 'Truck', 'Van / Minivan', 'Other'];

type Step = 1 | 2 | 3 | 4;

export default function BookingWizardModal() {
  const { isOpen, closeWizard } = useWizard();
  const [shouldRender, setShouldRender] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [problem, setProblem] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<string | null>(null);
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      document.body.style.overflow = 'hidden';
    } else {
      setVisible(false);
      document.body.style.overflow = '';
      const t = setTimeout(() => {
        setShouldRender(false);
        setStep(1);
        setProblem(null);
        setVehicle(null);
        setLocation('');
        setPhone('');
        setTouched(false);
      }, 240);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWizard();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeWizard]);

  if (!shouldRender) return null;

  const locationValid = location.trim().length >= 3;
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phoneDigits.length >= 10;

  function selectProblem(p: string) {
    setProblem(p);
    setTimeout(() => setStep(2), 160);
  }
  function selectVehicle(v: string) {
    setVehicle(v);
    setTimeout(() => setStep(3), 160);
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!locationValid || !phoneValid) return;
    setStep(4);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeWizard} />

      <div
        className="relative w-full max-w-lg bg-card border border-border rounded-3xl p-6 sm:p-8 max-h-[88vh] overflow-y-auto transition-all duration-300"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Book my mechanic"
      >
        <button
          onClick={closeWizard}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center hover:border-accent/50 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        <div className="flex items-center gap-2 mb-8 pr-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${step >= n ? 'grad-bg' : 'bg-border'}`} />
          ))}
        </div>

        {step === 1 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider grad-text mb-2">Step 1 of 3</p>
            <h3 className="font-display font-bold text-2xl mb-6">What&apos;s going on with your car?</h3>
            <div className="grid grid-cols-2 gap-3">
              {problems.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => selectProblem(p)}
                  className={`rounded-xl p-4 text-left border transition-all duration-150 active:scale-[0.98] ${
                    problem === p ? 'border-accent bg-background' : 'border-border hover:border-accent/50'
                  }`}
                >
                  <span className="font-semibold text-sm">{p}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider grad-text mb-2">Step 2 of 3</p>
            <h3 className="font-display font-bold text-2xl mb-6">What are you driving?</h3>
            <div className="grid grid-cols-2 gap-3">
              {vehicles.map((v, i) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => selectVehicle(v)}
                  className={`rounded-xl p-4 text-left border transition-all duration-150 active:scale-[0.98] ${
                    i === vehicles.length - 1 ? 'col-span-2' : ''
                  } ${vehicle === v ? 'border-accent bg-background' : 'border-border hover:border-accent/50'}`}
                >
                  <span className="font-semibold text-sm">{v}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(1)} className="mt-6 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              Back
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider grad-text mb-2">Step 3 of 3</p>
            <h3 className="font-display font-bold text-2xl mb-6">Where should we send the mechanic?</h3>
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="wiz-location" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  ZIP code or address
                </label>
                <input
                  id="wiz-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. 92401 or 118 Elm St"
                  className={`w-full rounded-xl bg-background border px-4 py-3.5 text-sm text-foreground placeholder:text-[var(--smoke)] outline-none transition-colors ${
                    touched && !locationValid ? 'border-red-500/60' : 'border-border focus:border-accent/50'
                  }`}
                />
                {touched && !locationValid && <p className="mt-1.5 text-xs text-red-400">Enter a ZIP code or address so we know where to send help.</p>}
              </div>
              <div>
                <label htmlFor="wiz-phone" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Phone number
                </label>
                <input
                  id="wiz-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 010-2929"
                  className={`w-full rounded-xl bg-background border px-4 py-3.5 text-sm text-foreground placeholder:text-[var(--smoke)] outline-none transition-colors ${
                    touched && !phoneValid ? 'border-red-500/60' : 'border-border focus:border-accent/50'
                  }`}
                />
                {touched && !phoneValid && <p className="mt-1.5 text-xs text-red-400">Enter a valid 10-digit phone number.</p>}
              </div>
              <button type="submit" className="w-full rounded-full py-4 text-base font-bold text-white cta-primary mt-2">
                Get My Quote
              </button>
              <button type="button" onClick={() => setStep(2)} className="w-full text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-1.5 pt-1">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                Back
              </button>
            </form>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full grad-bg mx-auto mb-6 flex items-center justify-center">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            </div>
            <h3 className="font-display font-bold text-2xl mb-3">Request received.</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              A technician will call or text you within <span className="text-foreground font-semibold">10 minutes</span> to confirm your flat-rate quote and ETA.
            </p>
            <div className="bg-background border border-border rounded-xl p-4 text-sm text-left space-y-1.5 mb-6">
              <p><span className="text-muted-foreground">Issue:</span> <span className="font-semibold">{problem}</span></p>
              <p><span className="text-muted-foreground">Vehicle:</span> <span className="font-semibold">{vehicle}</span></p>
              <p><span className="text-muted-foreground">Location:</span> <span className="font-semibold">{location}</span></p>
              <p><span className="text-muted-foreground">Phone:</span> <span className="font-semibold">{phone}</span></p>
            </div>
            <button onClick={closeWizard} className="w-full rounded-full py-3.5 text-sm font-bold text-white cta-primary">
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
