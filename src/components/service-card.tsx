
'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Service } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Tag } from 'lucide-react';
import HolographicCard from './ui/holographic-card';
import { StarBorder } from './ui/star-border';
import { BookingWizard } from './booking-wizard';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const placeholder = PlaceHolderImages.find(p => p.id === service.imageId);
  const imageUrl = placeholder?.imageUrl || "https://picsum.photos/seed/placeholder/600/400";
  const imageHint = placeholder?.imageHint || "service";

  return (
    <>
      <HolographicCard>
        <div className="flex flex-col h-full">
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={imageUrl}
              alt={service.name}
              width={600}
              height={400}
              className="object-cover rounded-t-lg w-full h-full"
              data-ai-hint={imageHint}
              loading="lazy"
            />
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="font-headline text-xl text-white">{service.name}</CardTitle>
              <CardDescription className="text-gray-400">{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-0 flex-grow">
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
            <CardFooter className="p-0 mt-6 flex justify-center">
              <StarBorder as="button" onClick={() => setIsWizardOpen(true)} className="w-full">
                <span className="w-full">Comprar Agora</span>
              </StarBorder>
            </CardFooter>
          </div>
        </div>
      </HolographicCard>
      <BookingWizard service={service} isOpen={isWizardOpen} onOpenChange={setIsWizardOpen} />
    </>
  );
}
