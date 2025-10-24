import { services } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nossos Serviços | ALD - Presença Digital Inteligente',
  description: 'Explore nossa lista selecionada de serviços de luxo para cuidados e relaxamento.',
};

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl text-primary">Nossos Serviços</h1>
        <p className="mt-2 text-lg text-muted-foreground">Desfrute de uma era de artesanato e luxo inigualáveis.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
