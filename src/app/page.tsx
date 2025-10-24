'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ServiceCard } from '@/components/service-card';
import { services } from '@/lib/data';
import { FAQSection } from '@/components/faq-section';
import { Pricing, PricingPlan } from '@/components/pricing';
import { StarBorder } from '@/components/ui/star-border';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

const pricingPlans: PricingPlan[] = [
  {
    name: "Essencial",
    price: "149",
    yearlyPrice: "",
    period: "pagamento único",
    features: [
      "Criação de sites",
      "Análise de público-alvo e persona",
      "Logotipo, paleta de cores e padrões",
    ],
    description: "O pacote ideal para iniciar sua presença digital com força.",
    buttonText: "Escolher Essencial",
    href: "/book",
    isPopular: false,
  },
  {
    name: "Completo",
    price: "349",
    yearlyPrice: "",
    period: "pagamento único",
    features: [
      "Criação de sites",
      "Cardápios digitais",
      "Posts para Instagram",
      "Google Meu Negócio",
      "Identidade Visual Completa",
      "Banner All My Links",
      "Análise de público-alvo",
      "Scripts de vendas",
    ],
    description: "A solução definitiva para uma presença digital completa e profissional.",
    buttonText: "Escolher Completo",
    href: "/book",
    isPopular: true,
  },
  {
    name: "Corporativo",
    price: "Contate-nos",
    yearlyPrice: "",
    period: "",
    features: [
        "Fazemos um preço especial para você com os serviços que você deseja!",
    ],
    description: "Soluções sob medida para sua empresa ou eventos especiais.",
    buttonText: "Ir para o WhatsApp",
    href: "https://wa.me/5511999999999",
    isPopular: false,
  },
];


export default function Home() {
  const featuredServices = services;
  const dashboardPreviewImage = PlaceHolderImages.find(p => p.id === 'dashboard-preview');

  return (
    <div className="flex flex-col">
      <ContainerScroll
        titleComponent={
          <div className="relative z-10 text-center">
            <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-[6px] md:tracking-[8px] uppercase mb-3 md:mb-4">
              ALD
            </h1>
            <p className="text-lg md:text-3xl font-normal text-[#E5E5E5] tracking-[8px] md:tracking-[12px] uppercase mb-1.5 md:mb-2">
              PRESENÇA DIGITAL
            </p>
            <p className="text-3xl md:text-5xl font-bold tracking-[4px] md:tracking-[6px] uppercase bg-gradient-to-r from-[#FF6B35] to-[#F4A300] bg-clip-text text-transparent inline-block">
              INTELIGENTE
            </p>
            <div className="w-[80px] md:w-[120px] h-1 bg-gradient-to-r from-[#FF6B35] to-[#06D6A0] mx-auto mt-5 md:mt-6 rounded-full" />
          </div>
        }
      >
        {dashboardPreviewImage && (
          <Image
            src={dashboardPreviewImage.imageUrl}
            alt={dashboardPreviewImage.description}
            data-ai-hint={dashboardPreviewImage.imageHint}
            height={720}
            width={1400}
            className="mx-auto rounded-2xl object-cover h-full object-left-top"
            draggable={false}
          />
        )}
      </ContainerScroll>

      {/* Manifesto Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] py-[100px] px-5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-[rgba(255,107,53,0.08)] rounded-full blur-[100px]"></div>
          <div className="absolute top-[80%] left-[80%] w-96 h-96 bg-[rgba(6,214,160,0.08)] rounded-full blur-[100px]"></div>
        </div>
        
        <div className="relative z-10 max-w-[800px] mx-auto text-center md:text-left lg:text-center">

          {/* Bloco 1: Dor */}
          <div className="mb-20">
            <p className="text-lg md:text-xl lg:text-2xl text-[#E5E5E5] leading-relaxed mb-10">
              Você trabalha duro. Seu produto é bom. Seu serviço é de qualidade.
            </p>
            <div className="space-y-5">
              <p className="text-xl md:text-2xl lg:text-2xl text-[#E5E5E5] leading-relaxed">
                Mas quando alguém procura no Google... <span className="font-bold text-[#FF6B35]">você não aparece</span>.
              </p>
              <p className="text-xl md:text-2xl lg:text-2xl text-[#E5E5E5] leading-relaxed">
                Quando olham seu Instagram... <span className="font-bold text-[#FF6B35]">parece amador</span>.
              </p>
              <p className="text-xl md:text-2xl lg:text-2xl text-[#E5E5E5] leading-relaxed">
                Quando comparam você com a concorrência... <span className="font-bold text-[#FF6B35]">você perde</span>.
              </p>
            </div>
            <div className="w-[60px] h-[3px] bg-[#FF6B35] mx-auto my-[60px]"></div>
          </div>

          {/* Bloco 2: Virada */}
          <div className="mb-20">
            <p className="text-lg md:text-xl lg:text-xl text-[#E5E5E5] italic mb-10 text-center">
              E isso não é por falta de talento.<br/>
              É por falta de <span className="font-bold text-[#06D6A0]">presença digital profissional</span>.
            </p>
            
            <div className="bg-[rgba(31,31,31,0.6)] border border-[rgba(255,255,255,0.1)] rounded-2xl p-8 md:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-[10px]">
              <h2 className="text-2xl md:text-3xl text-white font-bold mb-6">A ALD existe pra mudar isso.</h2>
              <div className="space-y-4 text-lg md:text-xl text-[#E5E5E5] leading-relaxed">
                <p>Pra fazer pequenos negócios <strong className="font-bold">parecerem grandes</strong>.</p>
                <p>Pra transformar empreendedores invisíveis em <strong className="font-bold">marcas impossíveis de ignorar</strong>.</p>
              </div>
            </div>
          </div>

          {/* Bloco 3: Empoderamento */}
          <div className="mb-20">
            <ul className="space-y-4 list-none p-0 text-lg md:text-xl text-[#E5E5E5] leading-relaxed">
              <li className="flex items-center justify-center md:justify-start lg:justify-center"><span className="text-[#FF6B35] font-bold mr-2.5">→</span> Porque você merece ser visto.</li>
              <li className="flex items-center justify-center md:justify-start lg:justify-center"><span className="text-[#FF6B35] font-bold mr-2.5">→</span> Porque seu negócio merece respeito.</li>
              <li className="flex items-center justify-center md:justify-start lg:justify-center"><span className="text-[#FF6B35] font-bold mr-2.5">→</span> Porque chegou a hora de evoluir.</li>
            </ul>

            <div className="mt-20 text-center">
              <p className="text-sm md:text-base lg:text-lg text-[#A0A0A0] tracking-[2px] uppercase mb-5">
                ALD — Presença Digital Inteligente.
              </p>
              <div className="relative w-full max-w-[600px] mx-auto my-10">
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-4/5 h-[3px] bg-gradient-to-r from-[#FF6B35] to-[#06D6A0]"></div>
                <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold bg-gradient-to-r from-[#FF6B35] via-[#F4A300] to-[#F4A300] text-transparent bg-clip-text">
                  Pareça grande. Venda como grande.
                </h1>
              </div>
              <div className="mt-8">
                <StarBorder as={Link} href="/works" className="max-w-xs mx-auto">
                    Ver Exemplos
                </StarBorder>
              </div>
            </div>
          </div>

        </div>
      </section>

      <div className="container flex flex-col gap-12 md:gap-16 py-12 md:py-16">
        {/* Featured Services Section */}
        <section id="servicos">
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

        {/* Pricing Section */}
        <section id="combos">
          <Pricing
            plans={pricingPlans}
            title="Nossos Combos"
            description="Pacotes completos para transformar sua presença digital de uma vez por todas."
          />
        </section>

        {/* FAQ Section */}
        <section id="faq">
          <FAQSection />
        </section>
      </div>
    </div>
  );
}
