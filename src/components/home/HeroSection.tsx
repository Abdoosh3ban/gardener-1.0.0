import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, ShieldCheck } from 'lucide-react';
import { Button } from '../common/Button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-text text-white">
      <img src="/images/carousel-1.jpg" alt="Premium residential garden" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur">
            Professional garden services and operations
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Gardener
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
            Plan beautiful outdoor spaces, manage customers, schedule appointments, and keep every gardening service
            moving from one production-ready platform.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/register">
              <Button size="lg" icon={<CalendarDays size={20} />}>Book a consultation</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="secondary" icon={<ArrowRight size={20} />}>View dashboard</Button>
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-white/20 bg-white/95 p-5 text-text shadow-soft backdrop-blur">
          <img src="/images/carousel-2.jpg" alt="Small home garden design" className="h-72 w-full rounded-md object-cover" />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md bg-background p-4">
              <p className="text-3xl font-black text-primary">25+</p>
              <p className="text-sm font-semibold text-muted">years field experience</p>
            </div>
            <div className="rounded-md bg-background p-4">
              <p className="text-3xl font-black text-primary">98%</p>
              <p className="text-sm font-semibold text-muted">customer satisfaction</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-md border border-border p-4">
            <ShieldCheck className="text-primary" size={22} />
            <p className="text-sm font-semibold text-text">Licensed team, transparent pricing, and service-ready reporting.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
