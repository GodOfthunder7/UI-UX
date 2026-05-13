import Link from 'next/link';
import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <nav className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <Link href="/" className="font-bold text-lg">
          TechTrend
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-accent">
            Home
          </Link>
          <Link href="/products" className="text-foreground hover:text-accent">
            Products
          </Link>
          <Link href="#" className="text-foreground hover:text-accent">
            About
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/cart">
            <Button variant="ghost" size="sm">
              <ShoppingCart className="w-5 h-5" />
              <span className="ml-2">Cart</span>
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
