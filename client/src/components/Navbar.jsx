import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-glow backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-100">SpendWise</p>
        <p className="text-sm text-slate-300">Smart money control for modern teams</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className="md:hidden rounded-xl border border-white/10 px-3 py-2 text-slate-200" onClick={onToggleSidebar}>
          <Menu className="h-4 w-4" />
        </button>
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-white">{user?.name}</p>
          <p className="text-xs text-slate-400">{user?.email}</p>
        </div>
        <button type="button" onClick={logout} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm text-slate-100 hover:bg-white/10">
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
