import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <div className="flex flex-col items-center justify-center px-4 py-32 text-center pt-40">
        <span className="text-xs font-bold uppercase tracking-widest grad-text mb-4">404</span>
        <h1 className="font-display text-4xl font-bold">This road doesn&apos;t go anywhere.</h1>
        <p className="mt-4 text-muted-foreground text-sm">
          The page you&apos;re looking for took a wrong turn.
        </p>
        <Link
          href="/"
          className="mt-8 cta-primary text-white font-bold text-sm px-6 py-3.5 rounded-full hover:opacity-95 transition-opacity"
        >
          Back to the homepage
        </Link>
      </div>
      <Footer />
    </main>
  );
}
