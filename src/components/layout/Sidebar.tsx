import { NavLink } from 'react-router-dom';
import { BarChart3, CalendarDays, Leaf, Settings, Sprout, Users, Wrench } from 'lucide-react';
import { APP_NAME, dashboardNavItems } from '../../utils/constants';

const icons = [BarChart3, Users, Wrench, CalendarDays, Sprout, BarChart3, Settings];

export function Sidebar() {
  return (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-white">
      <div className="flex h-20 items-center gap-3 border-b border-border px-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
          <Leaf size={22} aria-hidden="true" />
        </span>
        <div>
          <p className="text-lg font-black text-text">{APP_NAME}</p>
          <p className="text-xs font-semibold text-muted">Operations</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Dashboard navigation">
        {dashboardNavItems.map((item, index) => {
          const Icon = icons[index];
          const path = item === 'Dashboard' ? '/dashboard' : `/dashboard?view=${item.toLowerCase()}`;

          return (
            <NavLink
              key={item}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition ${
                  isActive && item === 'Dashboard'
                    ? 'bg-primary text-white'
                    : 'text-muted hover:bg-primary/10 hover:text-primary'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {item}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
