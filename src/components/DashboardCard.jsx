const DashboardCard = ({ title, value, icon: Icon, tone = 'from-slate-800 to-slate-900' }) => {
  return (
    <div className={`rounded-[28px] border border-white/10 bg-gradient-to-br ${tone} p-5 shadow-glow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-300">{title}</p>
          <p className="mt-3 text-3xl font-bold text-white">{value}</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-3 text-brand-100">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
