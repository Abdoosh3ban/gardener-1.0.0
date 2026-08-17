import { BadgeCheck, Clock3, UsersRound } from 'lucide-react';
import { Card } from '../ui/Card';

const features = [
  {
    title: 'Transparent quotes',
    description: 'Clear scopes, recurring plans, and no hidden service costs for homeowners or commercial accounts.',
    icon: BadgeCheck,
  },
  {
    title: 'Dedicated teams',
    description: 'Assign specialists by plant type, property size, route, and maintenance requirements.',
    icon: UsersRound,
  },
  {
    title: 'Reliable scheduling',
    description: 'Coordinate bookings, reminders, route timing, and follow-up work without manual spreadsheets.',
    icon: Clock3,
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h2 className="text-xl font-black text-text">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{feature.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
