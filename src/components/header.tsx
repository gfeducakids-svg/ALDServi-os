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

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-4 md:px-6">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image 
              src="https://i.imgur.com/xxGkIvs.png" 
              alt="ALD - Presença Digital Inteligente Logo"
              width={100}
              height={40}
              className="h-auto w-auto"
              priority
            />
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/#servicos"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Serviços
            </Link>
            <Link
              href="/#combos"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Combos
            </Link>
            <Link
              href="/#fale-conosco"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Fale conosco
            </Link>
            <Link
              href="/#faq"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              FAQ
            </Link>
          </nav>
        </div>
        
        {/* Mobile Header */}
        <div className="flex md:hidden items-center justify-between w-full">
            <Link href="/" className="flex items-center space-x-2">
                <Image 
                    src="https://i.imgur.com/xxGkIvs.png" 
                    alt="ALD - Presença Digital Inteligente Logo"
                    width={80}
                    height={32}
                    className="h-auto w-auto"
                    priority
                />
            </Link>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/profile">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Perfil</span>
                    </Link>
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Menu</span>
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild><Link href="/#servicos">Serviços</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/#combos">Combos</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/#fale-conosco">Fale conosco</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/#faq">FAQ</Link></DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

        {/* Desktop User Button */}
        <div className="hidden md:flex flex-1 items-center justify-end gap-2">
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
