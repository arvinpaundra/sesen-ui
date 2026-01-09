
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'IDR') {
  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  // The formatter for IDR might add ",00". We'll remove it.
  // It also uses "Rp" without a space, so we can use it directly.
  // e.g., Rp100.000
  return formatter.format(amount).replace(/,00$/, '');
}

export function formatCurrencyCompact(amount: number, currency: string = 'IDR') {
  const prefix = currency === 'IDR' ? 'Rp' : '';
  
  if (amount >= 1000000) {
    // For millions, show one decimal place if it's not .0
    const millions = (amount / 1000000).toFixed(1);
    return `${prefix} ${millions.endsWith('.0') ? Math.floor(amount / 1000000) : millions}M`;
  }
  if (amount >= 1000) {
    // For thousands, just show the integer part
    return `${prefix} ${Math.floor(amount / 1000)}K`;
  }
  return `${prefix} ${amount}`;
}
