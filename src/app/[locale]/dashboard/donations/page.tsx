
'use client';

import { useQuery } from '@tanstack/react-query';
import { getDonations } from '@/lib/api';
import { ArrowLeft, LoaderCircle, AlertCircle, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format, subDays, eachDayOfInterval, startOfDay } from 'date-fns';
import type { Donation } from '@/lib/schemas';
import React, { useState, useMemo } from 'react';
import type { DateRange } from 'react-day-picker';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn, formatCurrencyCompact } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTranslations } from 'next-intl';

type DailyEarnings = {
  date: string;
  total: number;
};

const processDataForChart = (donations: Donation[], dateRange: DateRange): DailyEarnings[] => {
  if (!donations || !dateRange.from || !dateRange.to) {
    return [];
  }

  const dailyTotals: { [key: string]: number } = {};
  const interval = eachDayOfInterval({ start: dateRange.from, end: dateRange.to });

  // Initialize all days in the range with 0
  interval.forEach(day => {
    const formattedDate = format(day, 'MMM d');
    dailyTotals[formattedDate] = 0;
  });

  // Aggregate donations
  donations.forEach(donation => {
    const donationDate = startOfDay(new Date(donation.date));
    if (donationDate >= dateRange.from! && donationDate <= dateRange.to!) {
      const formattedDate = format(donationDate, 'MMM d');
      dailyTotals[formattedDate] += donation.amount;
    }
  });

  return Object.entries(dailyTotals).map(([date, total]) => ({
    date,
    total: parseFloat(total.toFixed(2)),
  }));
};


export default function DonationsPage() {
  const t = useTranslations('DonationsPage');
  const { data: donations, isLoading, isError, error } = useQuery<Donation[]>({
    queryKey: ['donations'],
    queryFn: getDonations,
  });

   const [date, setDate] = useState<DateRange | undefined>({
    from: subDays(new Date(), 6),
    to: new Date(),
  });

  const chartData = useMemo(() => {
    if (!donations || !date) return [];
    return processDataForChart(donations, date);
  }, [donations, date]);

  const filteredDonations = useMemo(() => {
    if (!donations || !date?.from) return [];
    return donations.filter(donation => {
      const donationDate = new Date(donation.date);
      return donationDate >= date.from! && donationDate <= (date.to || date.from!);
    });
  }, [donations, date]);


  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">{t('backToDashboard')}</span>
          </Link>
        </Button>
        <div>
           <h1 className="text-4xl font-extrabold font-headline tracking-tight text-foreground">
            <span className="relative inline-block">
              {t('title')}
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
          </h1>
          <p className="text-muted-foreground">{t('description')}</p>
        </div>
      </div>

       <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
                <CardTitle>{t('earningsOverview.title')}</CardTitle>
                <CardDescription>{t('earningsOverview.description')}</CardDescription>
            </div>
            <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full sm:w-[280px] justify-start text-left font-normal mt-4 sm:mt-0',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                    </>
                  ) : (
                    format(date.from, 'LLL dd, y')
                  )
                ) : (
                  <span>{t('pickDateRange')}</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={1}
                max={31} // Max 1 month range
                disabled={{ after: new Date() }}
              />
            </PopoverContent>
          </Popover>
        </CardHeader>
        <CardContent>
            {isLoading ? (
                 <div className="h-[350px] w-full flex items-center justify-center text-muted-foreground">
                    <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
                 </div>
            ): (
                 <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                             <defs>
                                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis 
                                dataKey="date" 
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis 
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${formatCurrencyCompact(Number(value), 'IDR').replace('Rp ', '')}`}
                            />
                             <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: 'var(--radius)',
                                }}
                                labelStyle={{ color: 'hsl(var(--foreground))' }}
                                itemStyle={{ color: 'hsl(var(--primary))' }}
                                formatter={(value: number) => [formatCurrencyCompact(value, 'IDR'), t('total')]}
                            />
                            <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}
        </CardContent>
       </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('history.title')}</CardTitle>
          <CardDescription>{t('history.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-24">
              <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
              <p className="mt-4">{t('loadingHistory')}</p>
            </div>
          )}
          {isError && (
            <div className="flex flex-col items-center justify-center text-center text-destructive py-24">
              <AlertCircle className="h-8 w-8" />
              <p className="mt-4 font-semibold">{t('loadError.title')}</p>
              <p className="text-sm">{error instanceof Error ? error.message : t('loadError.unknown')}</p>
            </div>
          )}
          {!isLoading && !isError && donations && (
             <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('table.date')}</TableHead>
                    <TableHead>{t('table.from')}</TableHead>
                    <TableHead>{t('table.amount')}</TableHead>
                    <TableHead>{t('table.message')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDonations.length > 0 ? (
                    filteredDonations.map((donation) => (
                      <TableRow key={donation.id}>
                        <TableCell>
                          <div className="hidden md:block">
                            {format(new Date(donation.date), 'PPP p')}
                          </div>
                          <div className="md:hidden">
                            {format(new Date(donation.date), 'PP')}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{donation.name}</TableCell>
                        <TableCell>
                          <Badge className="bg-accent text-accent-foreground hover:bg-accent/80">
                            {formatCurrencyCompact(donation.amount)}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[250px] truncate">{donation.message}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-24 text-center">
                        {t('noDonationsFound')}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
