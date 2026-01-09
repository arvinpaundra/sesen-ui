
import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import PaymentMethods from '@/components/landing/payment-methods';
import HowItWorks from '@/components/landing/how-it-works';
import Features from '@/components/landing/features';
import FAQ from '@/components/landing/faq';
import CTA from '@/components/landing/cta';
import Footer from '@/components/footer';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('LandingPage');
  
  const navLinks = [
    { href: '#how-it-works', label: t('Header.howItWorks') },
    { href: '#features', label: t('Header.features') },
    { href: '#faq', label: t('Header.faq') },
  ];

  const faqs = [
    { question: t('FAQ.q1'), answer: t('FAQ.a1') },
    { question: t('FAQ.q2'), answer: t('FAQ.a2') },
    { question: t('FAQ.q3'), answer: t('FAQ.a3') },
    { question: t('FAQ.q4'), answer: t('FAQ.a4') },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header navLinks={navLinks} />
      <main className="flex-1">
        <Hero />
        <PaymentMethods />
        <HowItWorks />
        <Features />
        <FAQ faqs={faqs} />
      </main>
      <div className="bg-gradient-to-b from-background to-primary/10">
        <CTA />
        <Footer />
      </div>
    </div>
  );
}
