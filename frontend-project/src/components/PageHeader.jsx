import { motion } from "framer-motion";

function PageHeader({ eyebrow, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between"
    >
      <div>
        {eyebrow && <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-blue-600">{eyebrow}</p>}
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500 max-w-xl">{description}</p>}
      </div>
      {action}
    </motion.div>
  );
}

export default PageHeader;
