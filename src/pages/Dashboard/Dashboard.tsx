import { CalendarDays, Filter, Leaf, Search, UsersRound } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Button } from '../../components/common/Button';
import { Dropdown } from '../../components/ui/Dropdown';
import { Input } from '../../components/common/Input';
import { activities, appointments, customers, services, stats } from '../../utils/constants';
import type { Customer } from '../../types/common';

const customerColumns = [
  { key: 'name', header: 'Customer' },
  { key: 'property', header: 'Property' },
  { key: 'plan', header: 'Plan' },
  { key: 'lastVisit', header: 'Last visit' },
  { key: 'balance', header: 'Balance' },
  {
    key: 'status',
    header: 'Status',
    render: (customer: Customer) => (
      <Badge tone={customer.status === 'Active' ? 'success' : customer.status === 'Follow up' ? 'warning' : 'primary'}>
        {customer.status}
      </Badge>
    ),
  },
];

export function Dashboard() {
  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Dashboard</p>
          <h1 className="mt-1 text-3xl font-black text-text">Gardener operations</h1>
          <p className="mt-2 text-sm text-muted">Bookings, customers, services, notifications, and field activity in one place.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="ghost" icon={<Filter size={18} />}>Filters</Button>
          <Button icon={<CalendarDays size={18} />}>New appointment</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-sm font-semibold text-muted">{stat.label}</p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <p className="text-3xl font-black text-text">{stat.value}</p>
              <Badge tone={stat.tone === 'neutral' ? 'neutral' : stat.tone}>{stat.change}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-text">Upcoming appointments</h2>
              <p className="text-sm text-muted">Confirmed and pending gardening visits.</p>
            </div>
            <CalendarDays className="text-primary" size={24} />
          </div>
          <div className="space-y-3">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="grid gap-3 rounded-md border border-border p-4 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="font-bold text-text">{appointment.customer}</p>
                  <p className="text-sm text-muted">{appointment.service} • {appointment.location}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-text">{appointment.date}, {appointment.time}</span>
                  <Badge tone={appointment.status === 'Confirmed' ? 'success' : 'warning'}>{appointment.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-text">Recent activity</h2>
              <p className="text-sm text-muted">Live operational feed.</p>
            </div>
            <Leaf className="text-primary" size={24} />
          </div>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="border-l-2 border-primary/30 pl-4">
                <p className="font-bold text-text">{activity.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{activity.description}</p>
                <p className="mt-1 text-xs font-semibold text-primary">{activity.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-text">Gardening services</h2>
              <p className="text-sm text-muted">Catalog overview and service status.</p>
            </div>
            <UsersRound className="text-primary" size={24} />
          </div>
          <div className="space-y-3">
            {services.slice(0, 4).map((service) => (
              <div key={service.id} className="flex items-center gap-3 rounded-md border border-border p-3">
                <img src={service.image} alt={service.title} className="h-14 w-14 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-text">{service.title}</p>
                  <p className="text-sm text-muted">From {service.price}</p>
                </div>
                <Badge tone={service.status === 'Active' ? 'success' : 'warning'}>{service.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="border-b border-border p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_12rem_auto] md:items-end">
              <Input label="Search" placeholder="Search customers" />
              <Dropdown label="Status" options={['All', 'Active', 'Follow up', 'New']} />
              <Button icon={<Search size={18} />}>Search</Button>
            </div>
          </div>
          <Table columns={customerColumns} data={customers} />
        </Card>
      </div>
    </main>
  );
}
