
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Feather, Home, BookOpen, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedButton } from '@/components/ui/animated-button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Início', icon: Home },
  { href: '/quiz', label: 'Quiz', icon: Shield },
  { href: '/library', label: 'Biblioteca', icon: BookOpen },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold text-foreground transition-colors hover:text-accent">
            <Feather className="h-7 w-7 text-accent" />
            <span>São Miguel</span>
          </Link>
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant="ghost" className={cn('text-lg', pathname === item.href ? 'text-accent font-bold' : 'text-muted-foreground')}>
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
          <div className="md:hidden">
            <AnimatedButton asChild>
                <Link href="/quiz">Começar Quiz</Link>
            </AnimatedButton>
          </div>
        </div>
      </div>
    </header>
  );
}
