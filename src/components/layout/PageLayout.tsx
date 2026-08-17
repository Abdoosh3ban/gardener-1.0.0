import type { ReactNode } from 'react';

interface PageLayoutProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageLayout({ eyebrow, title, description, children }: PageLayoutProps) {
  return (
    <main className="bg-background">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          {eyebrow ? <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">{eyebrow}</p> : null}
          <h1 className="text-3xl font-black text-text sm:text-4xl">{title}</h1>
          {description ? <p className="mt-3 text-base leading-7 text-muted">{description}</p> : null}
        </div>
        {children}
      </section>
    </main>
  );
}
