import SesenLogo from '@/components/logo';
import type { ReactNode } from 'react';

export default function DonateLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4">
       <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="absolute inset-0 -z-10 animate-[pulse_10s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_40%)]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_12s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary)/0.1),transparent_40%)] [animation-delay:2s]" />
          <div className="absolute inset-0 -z-10 animate-[pulse_14s_ease-in-out_infinite] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.1),transparent_40%)] [animation-delay:4s]" />
        </div>
      <header className="absolute top-0 flex h-24 w-full items-center px-4 md:px-6">
        <SesenLogo />
      </header>
      <main className="w-full max-w-md">
        {children}
      </main>
      <footer className="absolute bottom-0 w-full p-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Sesen Stream. Powered with ❤️.</p>
      </footer>
    </div>
  );
}
