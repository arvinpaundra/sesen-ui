
'use client';

import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function CTA() {
  const t = useTranslations('LandingPage.CTA');
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
          <Sparkles className="h-8 w-8 text-primary-foreground" />
        </div>
        <h2 className="mt-6 text-3xl font-extrabold text-foreground font-headline md:text-4xl">
          {t('title')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {t('description')}
        </p>
        <Button size="lg" className="mt-8 rounded-full" asChild>
          <Link href="/register">{t('button')}</Link>
        </Button>
      </div>
    </section>
  );
}
