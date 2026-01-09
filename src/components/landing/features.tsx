
'use client';

import { BellRing, Zap, Combine } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Features() {
  const t = useTranslations('LandingPage.Features');

  const features = [
    {
      icon: <BellRing className="h-8 w-8 text-primary-foreground" />,
      title: t('realtime.title'),
      description: t('realtime.description'),
      color: 'bg-primary'
    },
    {
      icon: <Zap className="h-8 w-8 text-primary-foreground" />,
      title: t('easy.title'),
      description: t('easy.description'),
      color: 'bg-secondary'
    },
    {
      icon: <Combine className="h-8 w-8 text-primary-foreground" />,
      title: t('seamless.title'),
      description: t('seamless.description'),
      color: 'bg-accent'
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">{t('subtitle')}</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight font-headline sm:text-4xl">{t('title')}</p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold font-headline">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
