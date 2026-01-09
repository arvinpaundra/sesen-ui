
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import SesenLogo from '@/components/logo';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

type NavLink = {
  href: string;
  label: string;
};

export default function Header({ navLinks }: { navLinks: NavLink[] }) {
  const t = useTranslations('LandingPage.Header');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <SesenLogo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="/login">{t('login')}</Link>
          </Button>
          <Button className="rounded-full" asChild>
            <Link href="/register">{t('getStarted')}</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">{t('openMenu')}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw]">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b pb-4">
                   <SesenLogo />
                   <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                       <X className="h-6 w-6" />
                       <span className="sr-only">{t('closeMenu')}</span>
                   </Button>
                </div>
                <nav className="mt-8 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-4 border-t pt-6">
                    <Button variant="outline" className="rounded-full" asChild>
                      <Link href="/login">{t('login')}</Link>
                    </Button>
                    <Button className="rounded-full" asChild>
                       <Link href="/register">{t('getStarted')}</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
