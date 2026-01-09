
'use client';

import { UserPlus, Link as LinkIcon, MonitorPlay } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function HowItWorks() {
  const t = useTranslations('LandingPage.HowItWorks');

  const steps = [
    {
      icon: <UserPlus className="h-8 w-8 text-primary" />,
      title: t('step1.title'),
      description: t('step1.description'),
      color: 'text-primary'
    },
    {
      icon: <LinkIcon className="h-8 w-8 text-secondary" />,
      title: t('step2.title'),
      description: t('step2.description'),
      color: 'text-secondary'
    },
    {
      icon: <MonitorPlay className="h-8 w-8 text-accent" />,
      title: t('step3.title'),
      description: t('step3.description'),
      color: 'text-accent'
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
           <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">{t('subtitle')}</h2>
          <p className="mt-4 text-3xl font-bold tracking-tight font-headline sm:text-4xl">{t('title')}</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-6">
               <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-muted font-bold text-xl font-headline ${step.color}`}>
                 {index + 1}
               </div>
               <div>
                 <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                 <p className="mt-2 text-muted-foreground">{step.description}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
