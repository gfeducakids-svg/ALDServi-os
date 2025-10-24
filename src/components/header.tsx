import Link from 'next/link';
import { User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image 
            src="https://i.imgur.com/PFwkjty.jpeg" 
            alt="ALD - Presença Digital Inteligente Logo"
            width={120}
            height={40}
            className="h-auto w-auto"
          />
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <Link href="/services" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Serviços
          </Link>
          <Link href="/pricing" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Preços
          </Link>
          <Link href="/book" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Agendar
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/profile">
              <User className="h-5 w-5" />
              <span className="sr-only">Perfil</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
