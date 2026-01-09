
import type { ReactNode } from 'react';
import Footer from '@/components/footer';

export default function DonateLayout({ children, params }: { children: ReactNode, params: { username: string } }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center">
       <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="absolute inset-0 -z-10 animate-[pulse_10s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_40%)]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_12s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary)/0.1),transparent_40%)] [animation-delay:2s]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_14s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.1),transparent_40%)] [animation-delay:4s]" />
        </div>
      <div className="h-16 w-full" />
      <main className="flex w-full flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md">
         {children}
        </div>
      </main>
      <Footer username={params.username} />
    </div>
  );
}
