import { motion } from "framer-motion";

function StatsCard({ icon: Icon, title, value, tone = "blue", subtitle }) {
  const tones = {
    blue: "bg-blue-500 text-white shadow-blue-500/20",
    green: "bg-emerald-500 text-white shadow-emerald-500/20",
    amber: "bg-amber-500 text-white shadow-amber-500/20",
    slate: "bg-slate-900 text-white shadow-slate-900/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50"
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tones[tone]} shadow-lg`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">{title}</p>
          <p className="text-xl font-bold text-slate-900">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
      </div>
    </motion.div>
  );
}

export default StatsCard;
