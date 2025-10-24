import { services } from '@/lib/data';
import { ServiceCard } from '@/components/service-card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | Golden Era Services',
  description: 'Explore our curated list of luxury grooming and relaxation services.',
};

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl text-primary">Our Services</h1>
        <p className="mt-2 text-lg text-muted-foreground">Indulge in an era of unparalleled craftsmanship and luxury.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
