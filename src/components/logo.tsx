import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

export default function SesenLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold font-headline text-primary", className)}>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-5 w-5" />
        </span>
      <span>Sesen</span>
    </div>
  );
}
