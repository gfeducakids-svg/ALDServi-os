
"use client";

import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import { StarBorder } from "./ui/star-border";
import { BookingWizard } from "./booking-wizard";
import type { Service } from "@/lib/data";

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular: boolean;
}

interface PricingProps {
  plans: PricingPlan[];
  title?: string;
  description?: string;
}

export function Pricing({
  plans,
  title = "Preços Simples e Transparentes",
  description = "Escolha o plano que funciona para você. Todos os planos incluem acesso à nossa plataforma, ferramentas de geração de leads e suporte dedicado.",
}: PricingProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Service | null>(null);

  const handleBuyClick = (plan: PricingPlan) => {
    if (plan.price.includes('Contate')) {
      window.open(plan.href, '_blank');
      return;
    }
    
    const serviceEquivalent: Service = {
      id: plan.name.toLowerCase().replace(/\s/g, '-'),
      name: plan.name,
      description: plan.description,
      price: `R$${plan.price}`,
      duration: '',
      imageId: ''
    };
    setSelectedPlan(serviceEquivalent);
    setIsWizardOpen(true);
  };

  return (
    <div className="container py-20">
      <div className="text-center space-y-4 mb-12">
        <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl text-primary">
          {title}
        </h2>
        <p className="text-muted-foreground text-lg whitespace-pre-line">
          {description}
        </p>
      </div>

      <div className="flex justify-center items-center mb-10">
        <span className="font-semibold text-lg text-foreground">Pagamento Único</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start justify-center">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            whileInView={
              isDesktop
                ? {
                    y: plan.isPopular ? -20 : 0,
                    opacity: 1,
                    scale: plan.isPopular ? 1 : 0.95,
                  }
                : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
              damping: 20,
            }}
            className={cn(
              "rounded-2xl border p-6 text-center flex flex-col",
              plan.isPopular ? "border-primary border-2 shadow-primary/20 shadow-lg" : "border-border",
              !plan.isPopular && isDesktop && "mt-6"
            )}
          >
            {plan.isPopular && (
              <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                <div className="bg-primary py-1 px-4 rounded-full flex items-center shadow-lg">
                  <Star className="text-primary-foreground h-4 w-4 fill-current" />
                  <span className="text-primary-foreground ml-1 font-sans font-semibold text-sm">
                    Popular
                  </span>
                </div>
              </div>
            )}
            <div className="flex-1 flex flex-col">
              <p className="text-base font-semibold text-muted-foreground tracking-widest uppercase">
                {plan.name}
              </p>
              <div className="mt-6 flex items-baseline justify-center gap-x-1">
                <span className="text-5xl font-bold tracking-tight text-foreground">
                  {plan.price.includes('Contate') ? plan.price : `R$${plan.price}`}
                </span>
                {plan.period && !plan.price.includes('Contate') && (
                  <span className="text-sm font-semibold leading-6 tracking-wide text-muted-foreground">
                    / {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-8 space-y-3 text-sm flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-left text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <StarBorder as="button" onClick={() => handleBuyClick(plan)} className="w-full mt-8">
                  <span>{plan.buttonText.includes('WhatsApp') ? 'Ir para o WhatsApp' : 'Comprar Agora'}</span>
              </StarBorder>

              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                {plan.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      {selectedPlan && (
        <BookingWizard 
          service={selectedPlan} 
          isOpen={isWizardOpen} 
          onOpenChange={setIsWizardOpen}
          hideAdditionalInfo={true}
        />
      )}
    </div>
  );
}
