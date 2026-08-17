import { Star } from 'lucide-react';
import { Card } from '../ui/Card';

const testimonials = [
  {
    name: 'Sofia Patel',
    role: 'Homeowner',
    image: '/images/testimonial-1.jpg',
    quote: 'Gardener turned a neglected yard into a calm, practical outdoor space and kept every visit organized.',
  },
  {
    name: 'Daniel Rivera',
    role: 'Property Manager',
    image: '/images/testimonial-2.jpg',
    quote: 'The dashboard gives us a clear view of maintenance, seasonal work, and customer follow-ups.',
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Testimonials</p>
          <h2 className="mt-2 text-3xl font-black text-text sm:text-4xl">Trusted by clients who care about green spaces</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Gardener supports both service delivery and the operational workflows behind every appointment.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <div className="mb-4 flex gap-1 text-secondary">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="text-base leading-7 text-text">“{testimonial.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={testimonial.image} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-text">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
