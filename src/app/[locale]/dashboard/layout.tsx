
'use client';

import type { ReactNode } from 'react';
import SesenLogo from '@/components/logo';
import Link from 'next/link';
import Footer from '@/components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogOut, Settings, LifeBuoy, ChevronDown } from 'lucide-react';
import QueryProvider from '@/components/providers/query-provider';
import { useTranslations } from 'next-intl';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const t = useTranslations('DashboardLayout');

  return (
    <QueryProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="absolute inset-0 -z-10 animate-[pulse_10s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_40%)]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_12s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary)/0.1),transparent_40%)] [animation-delay:2s]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_14s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.1),transparent_40%)] [animation-delay:4s]" />
        </div>

        <header className="absolute top-0 z-30 flex h-24 w-full items-center justify-between px-4 md:px-6">
          <Link href="/dashboard">
            <SesenLogo />
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="group flex h-12 items-center gap-3 rounded-full border border-white/20 bg-card/80 px-4 py-2 text-foreground shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-card/90"
              >
                 <Image
                  src="https://placehold.co/100x100.png"
                  alt="User avatar"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                  data-ai-hint="user avatar"
                />
                <div className="hidden text-left md:block">
                  <p className="text-sm font-medium leading-none">Streamer</p>
                  <p className="text-xs leading-none text-muted-foreground">streamer@example.com</p>
                </div>
                 <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                 <span className="sr-only">{t('userMenu.open')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 mt-2 border-white/20 bg-popover/80 backdrop-blur-sm">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Streamer</p>
                  <p className="text-xs leading-none text-muted-foreground">streamer@example.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                 <Link href="/dashboard/settings"><Settings /> {t('userMenu.settings')}</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LifeBuoy /> {t('userMenu.support')}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/"><LogOut /> {t('userMenu.logout')}</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </header>
        <main className="flex-1 p-4 pt-28 md:p-6 md:pt-28 lg:p-8 lg:pt-32">
          <div className="mx-auto max-w-6xl">
           {children}
          </div>
        </main>
        <Footer />
      </div>
    </QueryProvider>
  );
}
