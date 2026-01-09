import Link from 'next/link';
import SesenLogo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="border-t border-primary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <SesenLogo />
            <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">How It Works</Link>
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
              <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</Link>
            </nav>
        </div>
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sesen Stream. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
