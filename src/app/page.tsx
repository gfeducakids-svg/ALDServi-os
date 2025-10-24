import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ServiceCard } from '@/components/service-card';
import { services } from '@/lib/data';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function Home() {
  const featuredServices = services;
  const scrollAnimationImage = PlaceHolderImages.find(p => p.id === 'dashboard-preview');


  return (
    <div className="flex flex-col">
      {/* Scroll Animation Section */}
      <section>
        <ContainerScroll
            titleComponent={
              <>
                <h2 className="font-headline text-4xl md:text-6xl text-primary">
                  ALD - Presença Digital Inteligente
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  Sua evolução digital começa aqui.
                </p>
              </>
            }
          >
            {scrollAnimationImage && <Image
              src={scrollAnimationImage.imageUrl}
              alt={scrollAnimationImage.description}
              height={720}
              width={1400}
              className="mx-auto rounded-2xl object-cover h-full object-left-top"
              draggable={false}
              data-ai-hint={scrollAnimationImage.imageHint}
            />}
          </ContainerScroll>
      </section>


      <div className="container flex flex-col gap-16 md:gap-24 py-16 md:py-24">
        {/* Featured Services Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl text-primary">Nossos Serviços Exclusivos</h2>
            <p className="mt-2 text-lg text-muted-foreground">Criados à perfeição, escolhidos por você.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
