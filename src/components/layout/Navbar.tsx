import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';
import { APP_NAME, publicNavItems } from '../../utils/constants';
import { Button } from '../common/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2 text-xl font-black text-primary">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
            <Leaf size={22} aria-hidden="true" />
          </span>
          {APP_NAME}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {publicNavItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-primary/10 hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="text-sm font-semibold text-muted hover:text-primary">
            Sign in
          </Link>
          <Link to="/register">
            <Button size="sm">Book a Visit</Button>
          </Link>
        </div>

        <Button
          variant="ghost"
          className="md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          icon={isOpen ? <X size={20} /> : <Menu size={20} />}
        />
      </nav>

      {isOpen ? (
        <div className="border-t border-border bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {publicNavItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-muted hover:bg-primary/10 hover:text-primary"
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/login" className="rounded-md px-3 py-2 text-sm font-semibold text-muted hover:bg-primary/10 hover:text-primary">
              Sign in
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
