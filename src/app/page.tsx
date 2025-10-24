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
            Experience Timeless Luxury
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
            Discover our exclusive services designed for the modern connoisseur.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link href="/book">Book an Appointment</Link>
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
                  Manage Your Experience
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  Book appointments, view your history, and get personalized recommendations, all in one place.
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
            <h2 className="font-headline text-3xl md:text-4xl text-primary">Our Signature Services</h2>
            <p className="mt-2 text-lg text-muted-foreground">Crafted to perfection, chosen by you.</p>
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
            <h2 className="font-headline text-3xl md:text-4xl">Step into a Golden Era</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Your journey towards impeccable style and relaxation begins here. Reserve your exclusive experience today.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/book">Reserve Your Time</Link>
            </Button>
          </section>
      </div>
    </div>
  );
}
