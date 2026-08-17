import { ArrowUpRight } from 'lucide-react';
import { services } from '../../utils/constants';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Services</p>
          <h2 className="mt-2 text-3xl font-black text-text sm:text-4xl">Gardening services ready for every property</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Service cards are data-driven and ready to connect to a backend catalog when the API is available.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden">
              <img src={service.image} alt={service.title} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <Badge tone={service.status === 'Active' ? 'success' : 'warning'}>{service.status}</Badge>
                  <span className="text-sm font-bold text-primary">From {service.price}</span>
                </div>
                <h3 className="text-xl font-black text-text">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
                <button className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80">
                  View service <ArrowUpRight size={16} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
