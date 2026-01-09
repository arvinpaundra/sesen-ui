
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { cn, formatCurrencyCompact } from '@/lib/utils';
import { Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';

const suggestedAmounts = [20000, 50000, 100000, 250000];

export default function DonatePage() {
  const t = useTranslations('PublicDonatePage');
  const [amount, setAmount] = useState<number | string>('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleAmountClick = (value: number) => {
    setAmount(value);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    setAmount(value === '' ? '' : Number(value));
  };

  return (
    <Card className="w-full bg-card/80 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="items-center text-center">
        <Image
          src="https://placehold.co/100x100.png"
          alt="Streamer avatar"
          width={80}
          height={80}
          className="rounded-full border-4 border-primary/50 shadow-lg"
          data-ai-hint="user avatar"
        />
        <div className="mt-4">
          <CardTitle className="font-headline text-2xl">{t('title', { name: 'Streamer' })}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-center block font-bold">{t('amountLabel')}</Label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {suggestedAmounts.map((suggested) => (
              <Button
                key={suggested}
                variant="outline"
                className={cn(
                  'py-6 text-base',
                  amount === suggested && 'bg-primary/20 border-primary text-primary'
                )}
                onClick={() => handleAmountClick(suggested)}
              >
                {formatCurrencyCompact(suggested)}
              </Button>
            ))}
          </div>
           <div className="relative mt-2">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">
                    Rp
                </span>
                <Input
                    id="amount"
                    type="text"
                    placeholder={t('amountPlaceholder')}
                    value={amount}
                    onChange={handleCustomAmountChange}
                    className="pl-10 text-lg text-center font-bold"
                />
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">{t('nameLabel')}</Label>
          <Input id="name" placeholder={t('namePlaceholder')} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">{t('messageLabel')}</Label>
          <Textarea id="message" placeholder={t('messagePlaceholder')} value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full rounded-full py-6 text-lg">
            <Heart className="mr-2 h-5 w-5"/>
            {t('submitButton', { amount: formatCurrencyCompact(Number(amount) || 0) })}
        </Button>
      </CardFooter>
    </Card>
  );
}
