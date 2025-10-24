'use client';
import Image from 'next/image';
import { services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

// Although metadata can't be used in a client component,
// we can keep it here for reference or future conversion to a server component.
// export const metadata: Metadata = {
//   title: 'Nossos Trabalhos | ALD - Presença Digital Inteligente',
//   description: 'Veja exemplos do nosso trabalho e a qualidade que entregamos.',
// };

const excludedServiceIds = [
  'scripts-de-vendas',
  'mapa-cliente-ideal',
  'google-meu-negocio-pro',
  'banner-all-links-pro',
];

export default function WorksPage() {
  // Filter placeholder images that are for the works gallery
  const workImages = PlaceHolderImages.filter(p => p.id.startsWith('work-'));
  const filteredServices = services.filter(service => !excludedServiceIds.includes(service.id));

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl text-primary">Nossos Trabalhos</h1>
        <p className="mt-2 text-lg text-muted-foreground">A prova da nossa qualidade em cada projeto.</p>
      </div>

      <div className="space-y-16">
        {filteredServices.map(service => {
          const serviceWorkImages = workImages.filter(img => img.id.startsWith(`work-${service.id}`));

          if (serviceWorkImages.length === 0) {
            return null; // Don't render a section if there are no images for the service
          }

          return (
            <div key={service.id}>
              <h2 className="font-headline text-2xl md:text-3xl text-primary/90 mb-4 text-center">{service.name}</h2>
              <Carousel
                opts={{
                  align: 'start',
                  loop: true,
                }}
                className="w-full max-w-4xl mx-auto"
              >
                <CarouselContent>
                  {serviceWorkImages.map((image, index) => (
                    <CarouselItem key={index} className="basis-5/6 md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <Card>
                          <CardContent className="flex aspect-square items-center justify-center p-0">
                            <Image
                              src={image.imageUrl}
                              alt={`${service.name} - Exemplo ${index + 1}`}
                              width={600}
                              height={600}
                              className="object-cover rounded-lg w-full h-full"
                              data-ai-hint={image.imageHint}
                              loading="lazy"
                            />
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-[-8px] md:left-[-50px]" />
                <CarouselNext className="right-[-8px] md:right-[-50px]" />
              </Carousel>
            </div>
          );
        })}
      </div>
    </div>
  );
}
