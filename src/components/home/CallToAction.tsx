import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export function CallToAction() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-lg bg-primary p-8 text-white md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl font-black">Ready to manage a better gardening business?</h2>
            <p className="mt-3 max-w-2xl text-white/80">
              Use Gardener to coordinate services, customers, bookings, reporting, and field-team work.
            </p>
          </div>
          <Link to="/register">
            <Button variant="secondary" size="lg" icon={<ArrowRight size={20} />}>Get started</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
