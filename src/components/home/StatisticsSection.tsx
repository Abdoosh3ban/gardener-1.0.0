const stats = [
  { value: '1,248', label: 'Happy clients' },
  { value: '3,740', label: 'Gardens completed' },
  { value: '64', label: 'Dedicated staff' },
  { value: '18', label: 'Industry awards' },
];

export function StatisticsSection() {
  return (
    <section className="relative bg-text py-16 text-white">
      <img src="/images/carousel-1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl font-black">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold text-white/75">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
