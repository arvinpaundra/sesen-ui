
'use client';

import { useQuery } from '@tanstack/react-query';
import { getDonations } from '@/lib/api';
import type { Donation } from '@/lib/schemas';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowUpRight, DollarSign, Heart, Users, LoaderCircle, AlertCircle, Crown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn, formatCurrencyCompact } from "@/lib/utils";
import { formatDistanceToNow } from 'date-fns';
import { useMemo } from 'react';
import { useTranslations } from 'next-intl';

export default function DashboardPage() {
  const t = useTranslations('DashboardPage');
  
  const { data: donations, isLoading, isError, error } = useQuery<Donation[]>({
    queryKey: ['donations'],
    queryFn: getDonations,
  });

  const totalRevenue = donations?.reduce((sum, d) => sum + d.amount, 0) ?? 0;
  const totalSupporters = new Set(donations?.map(d => d.name)).size ?? 0;
  const recentDonations = donations?.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5) ?? [];

  const topSupporters = useMemo(() => {
    if (!donations) return [];
    
    const supporterTotals: { [name: string]: number } = donations.reduce((acc, donation) => {
      acc[donation.name] = (acc[donation.name] || 0) + donation.amount;
      return acc;
    }, {} as { [name: string]: number });

    return Object.entries(supporterTotals)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [donations]);

  const navLinks = [
    { href: "/dashboard/widgets", label: t('nav.widgets') },
    { href: "/dashboard/donations", label: t('nav.donations') },
    { href: "/dashboard/payouts", label: t('nav.payouts') },
  ];

  const stats = [
    {
      icon: <DollarSign className="h-6 w-6 text-primary" />,
      title: t('stats.revenue.title'),
      value: formatCurrencyCompact(totalRevenue),
      change: t('stats.revenue.change'),
      isRainbow: true,
    },
    {
      icon: <Users className="h-6 w-6 text-secondary" />,
      title: t('stats.supporters.title'),
      value: totalSupporters.toString(),
      change: t('stats.supporters.change'),
    },
      {
      icon: <Heart className="h-6 w-6 text-accent" />,
      title: t('stats.goal.title'),
      value: t('stats.goal.value'),
      change: t('stats.goal.change'),
    },
  ];

  return (
    <div className="grid gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
           <h1 className="text-4xl font-extrabold font-headline tracking-tight text-foreground">
            {t.rich('welcome', {
              name: 'Streamer',
              name_span: (chunks) => (
                <span className="relative inline-block">
                  {chunks}
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 160 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10C24.4628 3.93019 90.509 -3.03816 158 6.5"
                      stroke="hsl(var(--secondary))"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              ),
            })}
          </h1>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
        <div className="flex gap-2">
            {navLinks.map((link) => (
                <Button key={link.href} variant="outline" className="bg-background/50 backdrop-blur-sm" asChild>
                    <Link href={link.href}>{link.label}</Link>
                </Button>
            ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
            <div key={stat.title} className={cn(
              stat.isRainbow && "animated-rainbow-border rounded-lg"
             )}>
              <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-lg h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium font-headline">{stat.title}</CardTitle>
                  {stat.icon}
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="h-10 w-3/4 animate-pulse bg-muted rounded-md mt-1" />
                    ): (
                        <>
                         <div className="text-2xl font-bold font-headline">{stat.value}</div>
                         <p className="text-xs text-muted-foreground font-body">{stat.change}</p>
                        </>
                    )}
                </CardContent>
              </Card>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-card/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                    <CardTitle className="font-headline">{t('activity.title')}</CardTitle>
                    <CardDescription>{t('activity.description')}</CardDescription>
                </div>
                <Button size="sm" variant="outline" className="bg-background/50 backdrop-blur-sm" asChild>
                    <Link href="/dashboard/donations">
                        {t('activity.viewAll')}
                        <ArrowUpRight className="h-4 w-4 ml-2" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
            {isLoading && (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-12">
                <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4">{t('activity.loading')}</p>
                </div>
            )}
            {isError && (
                <div className="flex flex-col items-center justify-center text-center text-destructive py-12">
                <AlertCircle className="h-8 w-8" />
                <p className="mt-4 font-semibold">{t('activity.error.title')}</p>
                <p className="text-sm">{error instanceof Error ? error.message : t('activity.error.unknown')}</p>
                </div>
            )}
            {!isLoading && !isError && (
                recentDonations.length > 0 ? (
                <div className="flex flex-col">
                    {recentDonations.map((donation, index) => (
                    <div key={donation.id} className={cn("flex items-start gap-4 py-4", index !== recentDonations.length - 1 && "border-b")}>
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                            <Heart className="h-5 w-5"/>
                        </div>
                        <div className="flex-1">
                        <p className="text-sm font-medium leading-none">
                          {t.rich('activity.donationText', {
                            name: donation.name,
                            amount: formatCurrencyCompact(donation.amount),
                            name_b: (chunks) => <span className="font-bold text-primary">{chunks}</span>,
                            amount_strong: (chunks) => <span className="font-bold text-accent">{chunks}</span>,
                          })}
                        </p>
                        {donation.message && <p className="text-sm text-muted-foreground mt-1 italic">"{donation.message}"</p>}
                        </div>
                        <div className="ml-auto text-sm text-muted-foreground">
                            {formatDistanceToNow(new Date(donation.date), { addSuffix: true })}
                        </div>
                    </div>
                    ))}
                </div>
                ) : (
                    <div className="text-center text-muted-foreground py-12">
                        <p>{t('activity.noActivity.title')}</p>
                        <p className="text-sm">{t('activity.noActivity.description')}</p>
                    </div>
                )
            )}
            </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">{t('topSupporters.title')}</CardTitle>
                <CardDescription>{t('topSupporters.description')}</CardDescription>
            </CardHeader>
            <CardContent>
                 {isLoading && (
                    <div className="space-y-4 pt-2">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="h-10 w-10 animate-pulse bg-muted rounded-full" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-2/3 animate-pulse bg-muted rounded-md" />
                                    <div className="h-3 w-1/2 animate-pulse bg-muted rounded-md" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                 {isError && (
                    <div className="flex flex-col items-center justify-center text-center text-destructive py-12">
                        <AlertCircle className="h-8 w-8" />
                        <p className="mt-4 font-semibold">{t('topSupporters.error')}</p>
                    </div>
                )}
                {!isLoading && !isError && (
                    topSupporters.length > 0 ? (
                        <div className="flex flex-col">
                            {topSupporters.map((supporter, index) => (
                                <div key={supporter.name} className={cn("flex items-center gap-4 py-3", index !== topSupporters.length - 1 && "border-b")}>
                                     <div className={cn(
                                         "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold",
                                         index === 0 && "bg-yellow-400/20 text-yellow-400",
                                         index === 1 && "bg-gray-400/20 text-gray-400",
                                         index === 2 && "bg-orange-400/20 text-orange-400",
                                         index > 2 && "bg-muted text-muted-foreground"
                                     )}>
                                        {index === 0 ? <Crown className="h-5 w-5" /> : `#${index + 1}`}
                                     </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold leading-none flex items-center">
                                           {supporter.name}
                                        </p>
                                        <p className="text-sm text-muted-foreground">{formatCurrencyCompact(supporter.total)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                         <div className="text-center text-muted-foreground py-12">
                            <p>{t('topSupporters.noSupporters.title')}</p>
                            <p className="text-sm">{t('topSupporters.noSupporters.description')}</p>
                        </div>
                    )
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
