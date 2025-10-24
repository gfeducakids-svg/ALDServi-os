import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ServiceCard } from '@/components/service-card';
import { services } from '@/lib/data';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { RecommendationTool } from '@/components/recommendation-tool';
import { FAQSection } from '@/components/faq-section';
import { Pricing, PricingPlan } from '@/components/pricing';
import ContactForm from '@/components/contact-form';

const pricingPlans: PricingPlan[] = [
  {
    name: "Clássico",
    price: "75",
    yearlyPrice: "60",
    period: "por mês",
    features: [
      "Acesso a todos os serviços padrão",
      "Agendamento prioritário",
      "Consulta de estilo mensal",
      "10% de desconto em compras de produtos",
    ],
    description: "Perfeito para manter seu visual exclusivo.",
    buttonText: "Escolher Clássico",
    href: "/book",
    isPopular: false,
  },
  {
    name: "Premium",
    price: "150",
    yearlyPrice: "120",
    period: "por mês",
    features: [
      "Tudo no plano Clássico",
      "Serviços premium ilimitados",
      "Passe de convidado duas vezes por mês",
      "Acesso exclusivo a novos produtos",
      "Plano de cuidados personalizado"
    ],
    description: "A experiência definitiva para o cavalheiro exigente.",
    buttonText: "Escolher Premium",
    href: "/book",
    isPopular: true,
  },
  {
    name: "Corporativo",
    price: "Contate-nos",
    yearlyPrice: "",
    period: "",
    features: [
        "Tudo no plano Premium",
        "Pacotes corporativos",
        "Serviços no local para eventos",
        "Gerente de contas dedicado",
        "Faturamento personalizado",
    ],
    description: "Soluções sob medida para toda a sua equipe ou eventos especiais.",
    buttonText: "Contatar Vendas",
    href: "/contact", // Assumindo que uma página de contato existe ou será criada
    isPopular: false,
  },
];


export default function Home() {
  const featuredServices = services;
  const scrollAnimationImage = PlaceHolderImages.find(p => p.id === 'dashboard-preview');


  return (
    <div className="flex flex-col">
      {/* Scroll Animation Section */}
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-primary relative z-10 leading-tight">
              ALD - Presença Digital Inteligente
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-muted-foreground relative z-10">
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
      
      {/* Manifesto Section */}
      <section className="container py-16 md:py-24 text-center max-w-4xl mx-auto">
        <div className="flex flex-col gap-8 text-lg md:text-xl text-muted-foreground animate-fade-in-up">
            <p>Você trabalha duro. Seu produto é bom. Seu serviço é de qualidade.</p>
            <p className="max-w-3xl mx-auto">
              Mas quando alguém procura no Google… <span className="text-foreground font-semibold">você não aparece.</span><br/>
              Quando olham seu Instagram… <span className="text-foreground font-semibold">parece amador.</span><br/>
              Quando comparam você com a concorrência… <span className="text-foreground font-semibold">você perde.</span>
            </p>
            <p>E isso não é por falta de talento.<br/>É por falta de <span className="text-primary font-semibold text-2xl">presença digital profissional.</span></p>
            <p className="text-3xl md:text-4xl text-foreground font-headline mt-6">A ALD existe pra mudar isso.</p>
            <p className="max-w-2xl mx-auto">
              Pra fazer pequenos negócios parecerem grandes.<br/>
              Transformar empreendedores invisíveis em marcas impossíveis de ignorar.
            </p>
            <div className="font-semibold text-foreground text-xl space-y-2 mt-4">
              <p>Porque você merece ser visto.</p>
              <p>Porque seu negócio merece respeito.</p>
              <p>Porque chegou a hora de evoluir.</p>
            </div>
            <p className="font-headline text-3xl text-primary mt-8">
              ALD — Presença Digital Inteligente.
            </p>
            <p className="text-2xl text-foreground">
              Pareça grande. Venda como grande.
            </p>
        </div>
      </section>


      <div className="container flex flex-col gap-16 md:gap-24 py-16 md:py-24">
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
            description="Junte-se ao clube e desfrute de benefícios exclusivos. Oferecemos planos flexíveis para se adequar ao seu estilo de vida."
          />
        </section>

        {/* Contact Section */}
        <section id="fale-conosco">
          <ContactForm />
        </section>

        {/* AI Recommendation Tool Section */}
        <section>
          <RecommendationTool />
        </section>

        {/* FAQ Section */}
        <section id="faq">
          <FAQSection />
        </section>
      </div>
    </div>
  );
}
