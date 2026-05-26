import clsx from "clsx";

function StatusBadge({ status }) {
  const styles = {
    paid: "bg-emerald-50 text-emerald-600 ring-emerald-600/10",
    partial: "bg-amber-50 text-amber-600 ring-amber-600/10",
    pending: "bg-rose-50 text-rose-600 ring-rose-600/10",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-lg px-2 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ring-inset",
        styles[status] || "bg-slate-50 text-slate-600 ring-slate-600/10"
      )}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
