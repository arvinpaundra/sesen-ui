
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SesenLogo from '@/components/logo';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Footer from '@/components/footer';

export default function RegisterPage() {
  const t = useTranslations('RegisterPage');
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center py-12">
        <Link href="/" className="absolute left-8 top-8">
          <SesenLogo />
        </Link>
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold font-headline">
               {t.rich('title', {
                account: (chunks) => (
                  <span className="relative inline-block">
                    {chunks}
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      viewBox="0 0 140 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 10C20.4628 3.93019 83.509 -3.03816 138 6.5"
                        stroke="hsl(var(--secondary))"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                ),
               })}
            </h1>
            <p className="text-balance text-muted-foreground">{t('description')}</p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="username">{t('nameLabel')}</Label>
              <Input id="username" placeholder={t('namePlaceholder')} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">{t('emailLabel')}</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">{t('passwordLabel')}</Label>
               <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="********"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-0 right-0 h-full rounded-l-none border-y border-r border-transparent px-3 py-2 text-primary/50 hover:border-input hover:bg-background hover:text-primary"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span className="sr-only">
                    {showPassword ? t('hidePassword') : t('showPassword')}
                  </span>
                </Button>
              </div>
            </div>
            <Button type="submit" className="w-full rounded-full">
              {t('submitButton')}
            </Button>
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">{t('orSeparator')}</span>
              </div>
            </div>
            <Button variant="outline" className="w-full rounded-full hover:bg-muted">
              {t('googleButton')}
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            {t('hasAccount.text')}{' '}
            <Link href="/login" className="underline">
              {t('hasAccount.link')}
            </Link>
          </div>
        </div>
         <div className="mt-auto pt-8">
            <Footer />
        </div>
      </div>
      <div className="hidden lg:block relative">
        <div className="absolute inset-0 -z-10 bg-primary/10">
          <div className="absolute top-[-10rem] left-[-10rem] h-[20rem] w-[20rem] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-[-5rem] right-[-5rem] h-[20rem] w-[20rem] rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute bottom-[-15rem] left-[15rem] h-[20rem] w-[20rem] rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="flex items-center justify-center h-full">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Image"
            width="1280"
            height="800"
            className="h-[400px] w-[600px] object-cover rounded-xl shadow-2xl"
            data-ai-hint="live streaming"
          />
        </div>
      </div>
    </div>
  );
}
