export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  imageId: string;
};

export const services: Service[] = [
  {
    id: 'site-profissional-express',
    name: 'Site Profissional Express',
    description: 'Design moderno e responsivo, páginas essenciais (Início, Sobre, Serviços, Contato), integração com WhatsApp e otimização para buscadores. Hospedagem e domínio inclusos.',
    price: 'R$ 99,90',
    duration: '1-5 dias',
    imageId: 'service1'
  },
  {
    id: 'google-meu-negocio-pro',
    name: 'Google Meu Negócio PRO',
    description: 'Apareça para quem te procura. Otimizamos seu perfil no Google Meu Negócio para você ser encontrado no mapa e nas pesquisas locais. Resultados em 48h.',
    price: 'R$ 19,90',
    duration: '48 horas',
    imageId: 'service2'
  },
  {
    id: 'identidade-visual-completa',
    name: 'Identidade Visual Completa',
    description: 'Crie uma marca memorável e profissional. Inclui logotipo, paleta de cores, padrões e manual de uso da marca. Faça seu negócio parecer maior do que é.',
    price: 'R$ 49,90',
    duration: '1 dia',
    imageId: 'service3'
  },
  {
    id: 'banner-all-links-pro',
    name: 'Banner All Links PRO',
    description: 'Transforme seu link da bio em um cartão de visitas digital profissional. Criamos uma identidade visual para seus links que aumenta suas vendas.',
    price: 'R$ 19,90',
    duration: '1 hora',
    imageId: 'service4'
  },
  {
    id: 'fotografia-ia',
    name: 'Fotografia Profissional com IA',
    description: 'Transforme fotos amadoras de celular em imagens com qualidade de estúdio usando inteligência artificial de ponta. Imagens mais nítidas e profissionais.',
    price: 'R$ 5,00/foto',
    duration: '1 hora',
    imageId: 'service5'
  },
  {
    id: 'ensaio-fashion-digital',
    name: 'Ensaio Fashion Digital',
    description: 'Apresente suas peças com profissionalismo sem contratar modelos. Usamos modelos virtuais, estúdio e edição para criar fotos de alta qualidade.',
    price: 'R$ 5,00/foto',
    duration: '24 horas',
    imageId: 'service6'
  },
  {
    id: 'feed-inteligente-templates',
    name: 'Feed Inteligente — Templates',
    description: 'Receba um branding completo para seu Feed e Stories do Instagram. Templates prontos e legendas adaptadas para manter seu perfil organizado e profissional.',
    price: 'R$ 19,90',
    duration: 'Imediato',
    imageId: 'service7'
  },
  {
    id: 'cardapio-digital-interativo',
    name: 'Cardápio Digital Interativo',
    description: 'Modernidade que aumenta suas vendas. Design personalizado, fotos profissionais e descrições estratégicas para instigar o cliente a comprar mais.',
    price: 'R$ 199,90',
    duration: '7 dias',
    imageId: 'service8'
  },
  {
    id: 'mapa-cliente-ideal',
    name: 'Mapa de Cliente Ideal',
    description: 'Descubra exatamente quem são seus clientes e como falar com eles para vender mais. Pare de adivinhar e comece a converter.',
    price: 'R$ 27,90',
    duration: 'Imediato',
    imageId: 'service9'
  },
  {
    id: 'scripts-de-vendas',
    name: 'Scripts de Vendas Prontos',
    description: 'Transforme seu atendimento em uma máquina de vendas. Scripts prontos para copiar e colar, acabando com a dúvida do que falar no WhatsApp.',
    price: 'R$ 19,90',
    duration: 'Imediato',
    imageId: 'service10'
  }
];
