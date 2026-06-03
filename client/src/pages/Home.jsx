import { ArrowRight, BarChart3, LockKeyhole, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Instant tracking', description: 'Log income and expenses in seconds with a fast, clean workflow.', icon: Sparkles },
  { title: 'Secure access', description: 'JWT-backed authentication keeps every dashboard private and protected.', icon: LockKeyhole },
  { title: 'Actionable insights', description: 'See your spending by category and month with charts built for clarity.', icon: BarChart3 },
  { title: 'A modern fintech feel', description: 'A responsive dashboard built to feel polished on mobile and desktop.', icon: ShieldCheck },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-8">
        <header className="flex items-center justify-between rounded-[28px] border border-white/10 bg-slate-900/80 px-5 py-4">
          <div>
            <p className="text-lg font-semibold text-white">SpendWise</p>
            <p className="text-sm text-slate-400">Modern expense tracking for ambitious teams.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/login" className="rounded-2xl border border-white/10 px-4 py-2 text-sm">Login</Link>
            <Link to="/register" className="rounded-2xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white">Get started</Link>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-sm text-brand-100">Finance dashboard</p>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">Take control of every dollar with SpendWise.</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Register, log transactions, filter activity, and view analytics in a modern dashboard designed for clarity.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-5 py-3 font-semibold text-white">
                Create account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="rounded-2xl border border-white/10 px-5 py-3 font-semibold text-white">Sign in</Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-glow">
            <div className="rounded-[24px] bg-slate-800/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Balance</p>
                  <p className="mt-2 text-3xl font-bold text-white">$12,400</p>
                </div>
                <div className="rounded-2xl bg-emerald-500/20 p-3 text-emerald-200">
                  <Wallet className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 px-3 py-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Income</p>
                  <p className="mt-2 text-lg font-semibold text-white">$7,200</p>
                </div>
                <div className="rounded-2xl bg-white/5 px-3 py-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Expenses</p>
                  <p className="mt-2 text-lg font-semibold text-white">$1,980</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5">
                <div className="mb-3 inline-flex rounded-2xl bg-brand-500/20 p-3 text-brand-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default Home;
