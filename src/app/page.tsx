import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ServiceCard } from '@/components/service-card';
import { services } from '@/lib/data';
import { RecommendationTool } from '@/components/recommendation-tool';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const featuredServices = services.slice(0, 3);
  const scrollAnimationImage = PlaceHolderImages.find(p => p.id === 'dashboard-preview');


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 p-4 animate-fade-in-up">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl tracking-tight" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
            Vivencie o Luxo Atemporal
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
            Descubra nossos serviços exclusivos projetados para o conhecedor moderno.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/services">Explorar Serviços</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link href="/book">Agende um Horário</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Scroll Animation Section */}
      <section>
        <ContainerScroll
            titleComponent={
              <>
                <h2 className="font-headline text-4xl md:text-6xl text-primary">
                  Gerencie sua Experiência
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  Agende horários, veja seu histórico e obtenha recomendações personalizadas, tudo em um só lugar.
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

        {/* AI Recommendation Section */}
        <section>
          <RecommendationTool />
        </section>

        {/* Closing Section */}
        <section className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl">Entre em uma Era de Ouro</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Sua jornada em direção ao estilo impecável e relaxamento começa aqui. Reserve sua experiência exclusiva hoje.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/book">Reserve Seu Horário</Link>
            </Button>
          </section>
      </div>
    </div>
  );
}
