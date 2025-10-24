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
    id: 'classic-haircut',
    name: 'O Corte Dourado',
    description: 'Um corte de cabelo e estilo de precisão, finalizado com um clássico barbear de navalha no pescoço e tratamento de toalha quente.',
    price: '€75',
    duration: '60 min',
    imageId: 'service1'
  },
  {
    id: 'luxury-shave',
    name: 'A Barba Soberana',
    description: 'Um barbear tradicional com toalha quente usando óleos pré-barba premium, espuma rica e um bálsamo pós-barba para o acabamento mais suave.',
    price: '€60',
    duration: '45 min',
    imageId: 'service2'
  },
  {
    id: 'grooming-package',
    name: 'O Pacote do Imperador',
    description: 'A experiência completa de cuidados. Inclui O Corte Dourado e A Barba Soberana para um visual verdadeiramente refinado.',
    price: '€120',
    duration: '105 min',
    imageId: 'service3'
  },
  {
    id: 'beard-trim',
    name: 'O Aparo de Barba Bronze',
    description: 'Modelagem e aparo especializado da sua barba, completo com alinhamento e aplicação do nosso óleo de barba exclusivo.',
    price: '€45',
    duration: '30 min',
    imageId: 'service4'
  },
    {
    id: 'facial-treatment',
    name: 'O Tratamento Facial de Ouro',
    description: 'Um tratamento facial revitalizante projetado para limpar, esfoliar e hidratar a pele, deixando-a com um brilho radiante.',
    price: '€90',
    duration: '60 min',
    imageId: 'service5'
  },
    {
    id: 'executive-retreat',
    name: 'O Retiro Executivo',
    description: 'Relaxe com um pacote completo incluindo corte de cabelo, barba e tratamento facial. Um verdadeiro refúgio para o cavalheiro moderno.',
    price: '€200',
    duration: '180 min',
    imageId: 'service6'
  },
];
