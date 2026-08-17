import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Bell, Menu, Search, X } from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { Button } from '../components/common/Button';

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[18rem_1fr]">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {isSidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-text/50"
            aria-label="Close dashboard navigation"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="relative h-full w-72">
            <Sidebar />
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="lg:hidden"
              aria-label="Open dashboard navigation"
              onClick={() => setIsSidebarOpen(true)}
              icon={<Menu size={20} />}
            />
            <label className="hidden h-11 min-w-80 items-center gap-2 rounded-md border border-border bg-background px-3 md:flex">
              <Search size={18} className="text-muted" aria-hidden="true" />
              <input className="w-full bg-transparent text-sm outline-none" placeholder="Search customers, bookings, services" />
            </label>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" aria-label="Notifications" icon={<Bell size={20} />} />
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-text">Ava Morgan</p>
              <p className="text-xs text-muted">Garden Manager</p>
            </div>
            <img src="/images/testimonial-1.jpg" alt="Ava Morgan" className="h-10 w-10 rounded-full object-cover" />
            <Button
              variant="ghost"
              className="hidden"
              aria-label="Close dashboard navigation"
              onClick={() => setIsSidebarOpen(false)}
              icon={<X size={20} />}
            />
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
