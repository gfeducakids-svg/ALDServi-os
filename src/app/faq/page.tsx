import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | ALD - Presença Digital Inteligente',
  description: 'Respostas para as objeções e dúvidas mais comuns sobre nossos serviços.',
};

const faqItems = [
    {
        question: "Já tenho rede social.",
        answer: "Ótimo! Mas quando alguém pesquisa no Google \"[seu negócio] perto de mim\", você aparece? 97% das pessoas buscam no Google antes de comprar. Rede social é importante, mas sozinha não te coloca lá. A ALD cria sua presença completa: site + Google + identidade profissional. Assim você é encontrado em todos os lugares."
    },
    {
        question: "É muito barato, será que é bom?",
        answer: "Entendemos a desconfiança. Conseguimos cobrar menos porque otimizamos todo o processo: templates inteligentes + automação + equipe especializada. Sem escritório caro, sem burocracia. Resultado: qualidade de agência premium por preço justo. Temos +200 clientes satisfeitos. Quer ver o portfólio real?"
    },
    {
        question: "Não entendo nada de marketing.",
        answer: "E nem precisa! 90% dos nossos clientes também não entendem. Você só faz 2 coisas: 1) Conta o que você faz. 2) Aprova o resultado. TODO o resto é com a gente. Você recebe tudo pronto, funcionando. É só usar e vender."
    },
    {
        question: "Não tenho tempo pra isso.",
        answer: "A ALD existe justamente pra quem não tem tempo. Você investe 10 minutos falando conosco e Nós faremos TUDO. Você recebe pronto. Sem reunião, sem complicação, sem precisar parar o trabalho. Só aprova e usa."
    },
    {
        question: "Prefiro pagar alguém que conheço.",
        answer: "Entendemos. Mas conhecer pessoalmente não garante resultado profissional. A ALD tem portfólio comprovado, depoimentos reais e atendimento humano direto no WhatsApp. Você fala com pessoas reais, vê o trabalho antes de pagar, e tem suporte total. Quer conversar 5 minutos pra conhecer melhor?"
    }
];

export default function FAQPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl text-primary">Dúvidas Comuns</h1>
            <p className="mt-2 text-lg text-muted-foreground">Respostas para as objeções mais frequentes.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-lg text-left hover:no-underline">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                        {item.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    </div>
  )
}
