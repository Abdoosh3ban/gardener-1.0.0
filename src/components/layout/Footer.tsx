import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { APP_NAME, services } from '../../utils/constants';

export function Footer() {
  return (
    <footer className="bg-text text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-2 text-xl font-black">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-text">
              <Leaf size={22} aria-hidden="true" />
            </span>
            {APP_NAME}
          </div>
          <p className="text-sm leading-6 text-white/70">
            Professional gardening, landscaping, and plant-care operations managed from one clean platform.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/80">Services</h2>
          <ul className="space-y-2 text-sm text-white/70">
            {services.slice(0, 5).map((service) => (
              <li key={service.id}>{service.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/80">Company</h2>
          <ul className="space-y-2 text-sm text-white/70">
            <li>About</li>
            <li>Customers</li>
            <li>Appointments</li>
            <li>Reports</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-white/80">Contact</h2>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2"><MapPin size={16} /> 120 Greenway Ave, Portland</li>
            <li className="flex gap-2"><Phone size={16} /> +1 (555) 019-2040</li>
            <li className="flex gap-2"><Mail size={16} /> hello@gardener.example</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-white/60">
        © 2026 {APP_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
