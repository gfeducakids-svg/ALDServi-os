import { Pricing, PricingPlan } from "@/components/pricing";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Combos | ALD - Presença Digital Inteligente',
  description: 'Escolha um pacote que se ajuste às suas necessidades e orçamento.',
};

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
    href: "https://wa.me/5588992745792",
    isPopular: false,
  },
];


export default function PricingPage() {
  return (
    <Pricing
      plans={pricingPlans}
      title="Nossos Combos"
      description="Pacotes completos para transformar sua presença digital de uma vez por todas."
    />
  );
}
