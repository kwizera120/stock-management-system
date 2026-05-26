import { useEffect, useState } from "react";
import { Activity, BadgeDollarSign, Clock3, ReceiptText, TrendingUp, Users, Wrench, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

import api from "../api/client";
import { formatCurrency } from "../utils/formatters";

function DashboardPage() {
  const [summary, setSummary] = useState({
    totalRecords: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    completedPayments: 0,
    balanceOutstanding: 0,
  });

  useEffect(() => {
    api.get("reports/dashboard-summary").then((response) => setSummary(response.data.data));
  }, []);

  const stats = [
    { icon: ReceiptText, label: "Total Records", value: summary.totalRecords, color: "bg-blue-500" },
    { icon: BadgeDollarSign, label: "Total Revenue", value: formatCurrency(summary.totalRevenue), color: "bg-emerald-500" },
    { icon: Clock3, label: "Pending Payments", value: summary.pendingPayments, color: "bg-amber-500" },
    { icon: Activity, label: "Outstanding", value: formatCurrency(summary.balanceOutstanding), color: "bg-rose-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-slate-900">Workshop Overview</h1>
        <p className="text-slate-500 text-sm">Real-time performance metrics and financial status.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50"
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color} text-white shadow-lg shadow-current/20`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Operational Insights</h3>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-400">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed mb-6">
            Our workshop is currently managing <span className="font-bold text-blue-600">{summary.totalRecords} active service records</span>. 
            The collection rate is showing positive momentum with <span className="font-bold text-emerald-600">{summary.completedPayments} fully settled accounts</span>.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-slate-900">
                {summary.totalRecords > 0 ? Math.round((summary.completedPayments / summary.totalRecords) * 100) : 0}%
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Payment Ratio</p>
              <p className="text-2xl font-bold text-slate-900">
                {summary.totalRevenue > 0 ? Math.round((summary.totalRevenue / (summary.totalRevenue + summary.balanceOutstanding)) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl shadow-slate-900/20 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold">Quick Actions</h3>
            <p className="text-slate-400 text-sm mt-1">Common management tasks</p>
          </div>
          <div className="space-y-3 mt-8">
            <button className="flex w-full items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-medium hover:bg-white/20 transition-all border border-white/5">
              <Users className="h-5 w-5 text-blue-400" />
              Manage Customers
            </button>
            <button className="flex w-full items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-medium hover:bg-white/20 transition-all border border-white/5">
              <Wrench className="h-5 w-5 text-emerald-400" />
              Service Catalog
            </button>
            <button className="flex w-full items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-medium hover:bg-white/20 transition-all border border-white/5">
              <CreditCard className="h-5 w-5 text-amber-400" />
              Collect Payments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
