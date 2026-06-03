import { Pencil, Trash2 } from 'lucide-react';

const TransactionTable = ({ transactions, onEdit, onDelete, filters, onFilterChange }) => {
  return (
    <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Recent transactions</p>
          <p className="text-sm text-slate-400">Filter and manage your latest activity.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Type
            <select value={filters.type} onChange={(event) => onFilterChange('type', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-slate-100">
              <option value="">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Category
            <select value={filters.category} onChange={(event) => onFilterChange('category', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-slate-100">
              <option value="">All</option>
              <option value="Food">Food</option>
              <option value="Housing">Housing</option>
              <option value="Utilities">Utilities</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Month
            <input type="month" value={filters.month} onChange={(event) => onFilterChange('month', event.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-slate-100" />
          </label>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="pb-3">Title</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Type</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction._id} className="border-t border-white/5 text-slate-100">
                <td className="py-3 pr-4">{transaction.title}</td>
                <td className="py-3 pr-4">{transaction.category}</td>
                <td className="py-3 pr-4">
                  <span className={`rounded-full px-2 py-1 text-xs ${transaction.type === 'income' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'}`}>{transaction.type}</span>
                </td>
                <td className="py-3 pr-4">{new Date(transaction.date).toLocaleDateString()}</td>
                <td className="py-3 pr-4">${Number(transaction.amount).toFixed(2)}</td>
                <td className="py-3 pr-4">
                  <div className="flex gap-2">
                    <button type="button" onClick={() => onEdit(transaction)} className="rounded-xl bg-white/5 p-2 text-slate-100 hover:bg-white/10">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => onDelete(transaction._id)} className="rounded-xl bg-rose-500/20 p-2 text-rose-100 hover:bg-rose-500/30">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {transactions.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-slate-400">
            No transactions match the current filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionTable;
