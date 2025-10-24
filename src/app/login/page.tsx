import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const bgImage = PlaceHolderImages.find(p => p.id === 'login-background');
  
  return (
    <div className="w-full lg:grid lg:min-h-[calc(100vh-var(--header-height,60px))] lg:grid-cols-2">
      <div className="flex items-center justify-center py-12 px-4">
        <Card className="mx-auto max-w-sm w-full border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary">Login</CardTitle>
            <CardDescription>
              Digite seu e-mail abaixo para fazer login em sua conta
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@exemplo.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Senha</Label>
                  <Link href="#" className="ml-auto inline-block text-sm underline hover:text-primary">
                    Esqueceu sua senha?
                  </Link>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
              <Button variant="outline" className="w-full">
                Login com Google
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Não tem uma conta?{' '}
              <Link href="/signup" className="underline hover:text-primary">
                Cadastre-se
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="hidden lg:block relative">
        {bgImage && (
            <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            data-ai-hint={bgImage.imageHint}
            width={1080}
            height={1080}
            className="object-cover w-full h-full"
            loading="lazy"
            priority={false}
          />
        )}
      </div>
    </div>
  )
}
