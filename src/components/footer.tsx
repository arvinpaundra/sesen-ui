
'use client';

import { useState, useEffect, useTransition } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Languages, LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Footer({ username }: { username?: string }) {
  const [year, setYear] = useState<number | null>(null);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleLocaleChange = (newLocale: string) => {
    startTransition(() => {
      router.replace(
          pathname,
        { locale: newLocale }
      );
    });
  };

  return (
    <footer className="w-full p-4 flex flex-col sm:flex-row items-center justify-center text-center text-sm text-muted-foreground gap-4">
      <p>&copy; {year || new Date().getFullYear()} Sesen Stream. Powered with ❤️.</p>
      <div className={cn("flex items-center gap-2", isPending && "opacity-50 pointer-events-none")}>
        {isPending ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
            <Languages className="h-4 w-4" />
        )}
        <Select onValueChange={handleLocaleChange} defaultValue={locale} disabled={isPending}>
          <SelectTrigger className="w-[120px] h-8 text-xs">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="id">Bahasa</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </footer>
  );
}
