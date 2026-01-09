import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Sesen Stream',
  description: 'Support Your Creativity, Stay Connected Through Donations',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This layout is intentionally left empty.
  // The actual layout is in src/app/[locale]/layout.tsx
  return children;
}
