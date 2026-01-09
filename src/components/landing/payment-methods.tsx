
'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const paymentMethods = [
  { name: 'GoPay', logo: 'https://placehold.co/100x40.png', hint: 'gopay logo' },
  { name: 'OVO', logo: 'https://placehold.co/100x40.png', hint: 'ovo logo' },
  { name: 'Dana', logo: 'https://placehold.co/100x40.png', hint: 'dana logo' },
  { name: 'LinkAja', logo: 'https://placehold.co/100x40.png', hint: 'linkaja logo' },
  { name: 'QRIS', logo: 'https://placehold.co/100x40.png', hint: 'qris logo' },
];

// Duplicate for a seamless scroll effect
const duplicatedPaymentMethods = [...paymentMethods, ...paymentMethods];

export default function PaymentMethods() {
  const t = useTranslations('LandingPage.Payments');
  return (
    <section id="payment-methods" className="bg-muted py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t('subtitle')}
          </h2>
          <p className="mt-4 text-3xl font-bold tracking-tight font-headline sm:text-4xl">
            {t('title')}
          </p>
        </div>
        <div className="relative mt-12 w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div className="animate-scroll flex w-max items-center gap-8">
            {duplicatedPaymentMethods.map((method, index) => (
              <div key={`${method.name}-${index}`} className="flex-shrink-0">
                 <Image
                  src={method.logo}
                  alt={`${method.name} logo`}
                  width={120}
                  height={48}
                  className="object-contain aspect-[3/1] grayscale transition-all hover:grayscale-0"
                  data-ai-hint={method.hint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
