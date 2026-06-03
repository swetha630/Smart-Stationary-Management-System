import { BarChart3, Home, LayoutDashboard, Wallet } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/', label: 'Home', icon: Home },
];

const Sidebar = ({ open }) => {
  return (
    <aside className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-20 w-72 border-r border-white/10 bg-slate-950/95 p-5 transition duration-200 md:static md:translate-x-0 md:rounded-[28px]`}>
      <div className="flex items-center gap-3 px-2 pb-8">
        <div className="rounded-2xl bg-brand-500/20 p-3 text-brand-100">
          <Wallet className="h-5 w-5" />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">SpendWise</p>
          <p className="text-sm text-slate-400">Expense intelligence</p>
        </div>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium ${
                isActive ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-white/5'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
