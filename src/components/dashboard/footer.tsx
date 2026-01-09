import Link from 'next/link';

export default function DashboardFooter() {
  return (
    <footer className="border-t bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-6 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Sesen Stream. All rights reserved.</p>
          <nav className="flex gap-4">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <Link href="#" className="hover:text-foreground">
              Support
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
