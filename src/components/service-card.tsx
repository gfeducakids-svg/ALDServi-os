import Image from 'next/image';
import Link from 'next/link';
import type { Service } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Tag } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === service.imageId);
  const imageUrl = placeholder?.imageUrl || "https://picsum.photos/seed/placeholder/600/400";
  const imageHint = placeholder?.imageHint || "service";

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1 bg-card/50 border-primary/10">
      <div className="relative h-56 w-full">
        <Image
          src={imageUrl}
          alt={service.name}
          fill
          className="object-cover"
          data-ai-hint={imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl">{service.name}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-primary" />
            <span>{service.price}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>{service.duration}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href="/book">Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
