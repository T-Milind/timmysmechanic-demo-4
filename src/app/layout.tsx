import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Space_Grotesk, Inter } from 'next/font/google';
import '@/styles/index.css';
import { WizardProvider } from '@/lib/wizard-context';
import BookingWizardModal from '@/app/components/BookingWizardModal';
import StickyMobileBar from '@/app/components/StickyMobileBar';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Timmy's Mobile Mechanic — The Shop Comes To You",
  description:
    'Flat-rate mobile auto repair. Oil changes, brakes, diagnostics, batteries and roadside fixes — at your home, office, or the roadside. No tow truck needed.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground antialiased selection:bg-primary selection:text-white">
        <WizardProvider>
          {children}
          <StickyMobileBar />
          <BookingWizardModal />
        </WizardProvider>
      </body>
    </html>
  );
}
