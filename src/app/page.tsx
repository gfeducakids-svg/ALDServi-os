import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ServiceCard } from '@/components/service-card';
import { services } from '@/lib/data';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import AuroraCanvas from '@/components/ui/ambient-aurora';

export default function Home() {
  const featuredServices = services;
  const scrollAnimationImage = PlaceHolderImages.find(p => p.id === 'dashboard-preview');


  return (
    <div className="flex flex-col">
      {/* Scroll Animation Section */}
      <section className="relative">
          <AuroraCanvas />
          <ContainerScroll
              titleComponent={
                <>
                  <h1 className="font-headline text-4xl md:text-6xl text-primary relative z-10">
                    ALD - Presença Digital Inteligente
                  </h1>
                  <p className="mt-2 text-lg text-muted-foreground relative z-10">
                    Sua evolução digital começa aqui.
                  </p>
                </>
              }
            >
              <div className="relative z-10">
                {scrollAnimationImage && <Image
                  src={scrollAnimationImage.imageUrl}
                  alt={scrollAnimationImage.description}
                  height={720}
                  width={1400}
                  className="mx-auto rounded-2xl object-cover h-full object-left-top"
                  draggable={false}
                  data-ai-hint={scrollAnimationImage.imageHint}
                />}
              </div>
            </ContainerScroll>
      </section>

      {/* Manifesto Section */}
      <section className="container py-16 md:py-24 text-center max-w-3xl mx-auto">
          <div className="flex flex-col gap-6 text-lg md:text-xl text-muted-foreground animate-fade-in-up">
              <p>Você trabalha duro. Seu produto é bom. Seu serviço é de qualidade.</p>
              <p>Mas quando alguém procura no Google… <span className="text-foreground font-semibold">você não aparece.</span><br/>
              Quando olham seu Instagram… <span className="text-foreground font-semibold">parece amador.</span><br/>
              Quando comparam você com a concorrência… <span className="text-foreground font-semibold">você perde.</span></p>
              <p>E isso não é por falta de talento.<br/>É por falta de <span className="text-primary font-semibold">presença digital profissional.</span></p>
              <p className="text-2xl md:text-3xl text-foreground font-headline mt-4">A ALD existe pra mudar isso.</p>
              <p>Pra fazer pequenos negócios parecerem grandes.<br/>
              Transformar empreendedores invisíveis em marcas impossíveis de ignorar.</p>
              <p className="font-semibold text-foreground">Porque você merece ser visto.<br/>
              Porque seu negócio merece respeito.<br/>
              Porque chegou a hora de evoluir.</p>
              <p className="font-headline text-2xl text-primary mt-4">ALD — Presença Digital Inteligente.<br/>
              <span className="text-xl text-foreground">Pareça grande. Venda como grande.</span></p>
          </div>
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
