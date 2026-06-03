import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await register(name, email, password);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-100">SpendWise</p>
        <h1 className="mt-3 text-3xl font-bold text-white">Create your account</h1>
        <p className="mt-2 text-sm text-slate-300">Join SpendWise to organize income, expenses, and growth tracking.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm text-slate-200">
            Full name
            <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-white" placeholder="Alex Morgan" />
          </label>
          <label className="block text-sm text-slate-200">
            Email
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-white" placeholder="you@example.com" />
          </label>
          <label className="block text-sm text-slate-200">
            Password
            <input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-white" placeholder="••••••••" />
          </label>
          <button type="submit" disabled={loading} className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white disabled:opacity-60">
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-300">
          Already have an account? <Link to="/login" className="text-brand-100">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
