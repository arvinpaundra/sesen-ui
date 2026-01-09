
'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PartyPopper, Zap, Lock, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Hero() {
  const t = useTranslations('LandingPage.Hero');
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-primary/5 py-16 md:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10rem] left-[-10rem] h-[20rem] w-[20rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-[-5rem] right-[-5rem] h-[20rem] w-[20rem] rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute bottom-[-15rem] left-[15rem] h-[20rem] w-[20rem] rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <a href="#" className="group mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary transition-all hover:border-primary/40 hover:bg-primary/20">
            <span>{t('announcement')}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {t.rich('title', {
              creativity: (chunks) => <span className="text-secondary">{chunks}</span>,
              connected: (chunks) => <span className="text-secondary">{chunks}</span>,
              donations: (chunks) => (
                <span className="relative inline-block">
                  {chunks}
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10C29.4237 3.93019 119.513 -3.03816 198 6.5"
                      stroke="hsl(var(--secondary))"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              ),
            })}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            {t('description')}
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button size="lg" className="rounded-full" asChild>
              <Link href="/register">{t('getStarted')}</Link>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="py-2 px-4 text-sm border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"><PartyPopper className="mr-2 h-4 w-4 text-primary" /> {t('badges.noFees')}</Badge>
            <Badge variant="outline" className="py-2 px-4 text-sm border-secondary/50 bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors"><Zap className="mr-2 h-4 w-4 text-secondary" /> {t('badges.setup')}</Badge>
            <Badge variant="outline" className="py-2 px-4 text-sm border-accent/50 bg-accent/10 text-accent hover:bg-accent/20 transition-colors"><Lock className="mr-2 h-4 w-4 text-accent" /> {t('badges.safe')}</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
