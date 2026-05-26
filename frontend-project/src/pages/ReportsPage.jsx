import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import api from "../api/client";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../utils/getErrorMessage";
import { formatCurrency, formatDate } from "../utils/formatters";

const reportSchema = z.object({
  date: z.string().min(1, "Date is required."),
});

function ReportsPage() {
  const [records, setRecords] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);
  const [dailyReport, setDailyReport] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    api.get("service-records").then((response) => setRecords(response.data.data));
  }, []);

  const fetchBill = async (recordId) => {
    try {
      const response = await api.get(`reports/service-bill/${recordId}`);
      setSelectedBill(response.data.data);
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to load bill details"));
    }
  };

  const fetchDailyReport = async ({ date }) => {
    try {
      const response = await api.get(`reports/daily-payments?date=${date}`);
      setDailyReport(response.data.data);
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to generate daily report"));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-slate-900">Financial Reports</h1>
        <p className="text-slate-500 text-sm">Generate service bills and track daily workshop revenue.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50 flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <FileText className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Select Record</h2>
          </div>
          <div className="flex-1">
            <DataTable
              columns={[
                { key: "plate", label: "Plate", render: (row) => <span className="font-semibold">{row.car?.plateNumber}</span> },
                { key: "service", label: "Service", render: (row) => row.service?.serviceName },
                { key: "paymentStatus", label: "Status", render: (row) => <StatusBadge status={row.paymentStatus} /> },
              ]}
              rows={records}
              renderActions={(row) => (
                <button 
                  type="button" 
                  onClick={() => fetchBill(row._id)} 
                  className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 transition-all hover:bg-blue-100"
                >
                  View Bill
                </button>
              )}
            />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-200/50">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Bill Preview</h2>
          {selectedBill ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-slate-900 p-6 text-white mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Total Price</p>
                <p className="text-3xl font-bold">{formatCurrency(selectedBill.servicePrice)}</p>
              </div>

              {[
                ["Plate Number", selectedBill.plateNumber],
                ["Service Name", selectedBill.serviceName],
                ["Service Date", formatDate(selectedBill.serviceDate)],
                ["Amount Paid", formatCurrency(selectedBill.amountPaid)],
                ["Payment Date", formatDate(selectedBill.paymentDate)],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-slate-50 py-3 last:border-0">
                  <span className="text-sm font-medium text-slate-500">{label}</span>
                  <span className="text-sm font-bold text-slate-900">{value}</span>
                </div>
              ))}
              <div className="pt-4 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Status</span>
                <StatusBadge status={selectedBill.paymentStatus} />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-4">
                <FileText className="h-8 w-8" />
              </div>
              <p className="text-sm text-slate-400 max-w-[200px]">Select a service record from the list to view the bill details.</p>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Daily Revenue Report</h2>
            <p className="text-slate-500 text-sm mt-1">Review collections for a specific date.</p>
          </div>
          <form onSubmit={handleSubmit(fetchDailyReport)} className="flex items-end gap-3">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Select Date</label>
              <input
                type="date"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                {...register("date")}
              />
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-95 disabled:opacity-70"
            >
              <Search className="h-4 w-4" />
              {isSubmitting ? "..." : "Generate"}
            </button>
          </form>
        </div>

        <DataTable
          columns={[
            { key: "plateNumber", label: "Plate Number", render: (row) => <span className="font-semibold">{row.plateNumber}</span> },
            { key: "serviceName", label: "Service Name" },
            { key: "serviceDate", label: "Service Date", render: (row) => formatDate(row.serviceDate) },
            { key: "amountPaid", label: "Revenue", render: (row) => <span className="font-bold text-emerald-600">{formatCurrency(row.amountPaid)}</span> },
          ]}
          rows={dailyReport}
          emptyMessage="Select a date and click Generate to view the daily report."
        />
      </div>
    </div>
  );
}

export default ReportsPage;
