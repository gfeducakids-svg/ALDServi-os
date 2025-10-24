import Link from 'next/link';
import { User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from './ui/theme-toggle';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image 
            src="https://i.imgur.com/xxGkIvs.png" 
            alt="ALD - Presença Digital Inteligente Logo"
            width={100}
            height={40}
            className="h-auto w-auto"
            style={{ filter: 'invert(1)' }}
          />
        </Link>
        <nav className="hidden items-center gap-4 text-sm lg:flex lg:gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 text-foreground/60 hover:text-foreground/80">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link href="/services">Serviços</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/pricing">Combos</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/book">Fale conosco</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/faq">FAQ</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
           <nav className="flex items-center gap-4 text-sm lg:hidden">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-1 text-foreground/60 hover:text-foreground/80">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Menu</span>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <Link href="/services">Serviços</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/pricing">Combos</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/book">Fale conosco</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/faq">FAQ</Link>
                </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          <ThemeToggle />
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
