import { Pricing, PricingPlan } from "@/components/pricing";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Preços | ALD - Presença Digital Inteligente',
  description: 'Escolha um plano que se ajuste às suas necessidades e orçamento.',
};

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


export default function PricingPage() {
  return (
    <Pricing
      plans={pricingPlans}
      title="Níveis de Assinatura"
      description="Junte-se ao clube e desfrute de benefícios exclusivos. Oferecemos planos flexíveis para se adequar ao seu estilo de vida."
    />
  );
}
