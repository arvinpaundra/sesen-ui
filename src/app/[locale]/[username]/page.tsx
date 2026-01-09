
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { cn, formatCurrencyCompact } from '@/lib/utils';
import { PartyPopper, Gift } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useTranslations } from 'next-intl';

const suggestedAmounts = [
  { value: 20000, color: 'primary' },
  { value: 50000, color: 'secondary' },
  { value: 100000, color: 'accent' },
  { value: 250000, color: 'chart-4' },
];

const paymentMethods = [
  { name: 'GoPay', logo: 'https://placehold.co/100x40.png', hint: 'gopay logo', color: 'primary' },
  { name: 'Dana', logo: 'https://placehold.co/100x40.png', hint: 'dana logo', color: 'secondary' },
  { name: 'ShopeePay', logo: 'https://placehold.co/100x40.png', hint: 'shopeepay logo', color: 'accent' },
  { name: 'QRIS', logo: 'https://placehold.co/100x40.png', hint: 'qris logo', color: 'chart-4' },
  { name: 'LinkAja', logo: 'https://placehold.co/100x40.png', hint: 'linkaja logo', color: 'chart-5' },
];

export default function DonatePage() {
  const t = useTranslations('DonatePage');
  const params = useParams();
  const username = typeof params.username === 'string' ? params.username : '';

  const [amount, setAmount] = useState<number | string>('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleAmountClick = (value: number) => {
    setAmount(value);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
    setAmount(value === '' ? '' : Number(value));
  };
  
  const capitalizeFirstLetter = (string: string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  const colorVariants: { [key: string]: string } = {
    primary: 'hover:border-primary hover:bg-primary/10 data-[active=true]:bg-primary/20 data-[active=true]:border-primary data-[active=true]:text-primary',
    secondary: 'hover:border-secondary hover:bg-secondary/10 data-[active=true]:bg-secondary/20 data-[active=true]:border-secondary data-[active=true]:text-secondary',
    accent: 'hover:border-accent hover:bg-accent/10 data-[active=true]:bg-accent/20 data-[active=true]:border-accent data-[active=true]:text-accent',
    'chart-4': 'hover:border-chart-4 hover:bg-chart-4/10 data-[active=true]:bg-chart-4/20 data-[active=true]:border-chart-4 data-[active=true]:text-chart-4',
    'chart-5': 'hover:border-chart-5 hover:bg-chart-5/10 data-[active=true]:bg-chart-5/20 data-[active=true]:border-chart-5 data-[active=true]:text-chart-5',
  };

  return (
    <Card className="w-full bg-card/80 backdrop-blur-sm border-white/20 shadow-lg relative overflow-hidden">
       <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-primary/10 to-transparent -z-10" />
      <CardHeader className="items-center text-center pt-12">
        <div className="flex items-center gap-2 text-primary">
            <Gift className="h-8 w-8" />
        </div>
        <div className="mt-4">
          <CardTitle className="font-headline text-3xl font-bold tracking-tight">{t('supportTitle', {username: capitalizeFirstLetter(username)})}</CardTitle>
          <CardDescription>{t('supportDescription')}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-center block font-bold">{t('amountLabel')}</Label>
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
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 pt-2">
            {suggestedAmounts.map((suggested) => (
              <Button
                key={suggested.value}
                variant="outline"
                data-active={amount === suggested.value}
                className={cn(
                  'py-6 text-base transition-colors duration-200',
                  colorVariants[suggested.color]
                )}
                onClick={() => handleAmountClick(suggested.value)}
              >
                {formatCurrencyCompact(suggested.value)}
              </Button>
            ))}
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
         <div className="space-y-2">
          <Label className="text-center block font-bold">{t('paymentLabel')}</Label>
          <div className="flex flex-wrap justify-center gap-2">
            {paymentMethods.map((method) => (
              <Button
                key={method.name}
                variant="outline"
                data-active={selectedPayment === method.name}
                className={cn(
                  'h-16 p-2 flex items-center justify-center transition-all duration-200 w-2/5 sm:w-[30%]',
                   colorVariants[method.color]
                )}
                onClick={() => setSelectedPayment(method.name)}
              >
                <Image
                  src={method.logo}
                  alt={method.name}
                  width={80}
                  height={32}
                  className="object-contain"
                  data-ai-hint={method.hint}
                />
              </Button>
            ))}
          </div>
        </div>
        <div className="flex items-start space-x-2 pt-2">
          <Checkbox 
            id="terms" 
            checked={termsAccepted}
            onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
            className="mt-1"
          />
          <Label htmlFor="terms" className="text-sm font-medium leading-relaxed text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {t('termsLabel')} <a href="#" className="underline text-primary">{t('termsLink')}</a>
          </Label>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full rounded-full py-6 text-lg" disabled={!amount || !name || !selectedPayment || !termsAccepted}>
            <PartyPopper className="mr-2 h-5 w-5"/>
            {t('submitButton', {amount: formatCurrencyCompact(Number(amount) || 0)})}
        </Button>
      </CardFooter>
    </Card>
  );
}
