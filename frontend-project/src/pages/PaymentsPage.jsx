import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import api from "../api/client";
import AppModal from "../components/AppModal";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import { getErrorMessage } from "../utils/getErrorMessage";
import { formatCurrency, formatDate } from "../utils/formatters";

const schema = z.object({
  serviceRecordId: z.string().min(1, "Service record is required"),
  paymentDate: z.string().min(1, "Payment date is required"),
  receivedBy: z.string().trim().min(3, "Name is too short").max(80),
  amount: z.coerce.number().min(0.01, "Amount must be greater than zero"),
  notes: z.string().max(300, "Notes too long").optional(),
});

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [records, setRecords] = useState([]);
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const loadData = async () => {
    try {
      const [paymentsResponse, recordsResponse] = await Promise.all([api.get("payments"), api.get("service-records")]);
      setPayments(paymentsResponse.data.data);
      setRecords(recordsResponse.data.data);
    } catch (error) {
      toast.error("Failed to load payment history");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onSubmit = async (values) => {
    try {
      await api.post("payments", values);
      toast.success("Payment recorded successfully");
      reset();
      setOpen(false);
      loadData();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to save payment"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payment History</h1>
          <p className="text-slate-500 text-sm">Track customer collections and workshop revenue.</p>
        </div>
        <button 
          type="button" 
          onClick={() => setOpen(true)} 
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Record Payment
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50">
        <DataTable
          columns={[
            { key: "plate", label: "Plate", render: (row) => <span className="font-semibold text-slate-900">{row.serviceRecord?.car?.plateNumber}</span> },
            { key: "service", label: "Service", render: (row) => row.serviceRecord?.service?.serviceName },
            { key: "paymentDate", label: "Payment Date", render: (row) => formatDate(row.paymentDate) },
            { key: "amount", label: "Amount", render: (row) => <span className="font-bold text-emerald-600">{formatCurrency(row.amount)}</span> },
            { key: "receivedBy", label: "Received By" },
          ]}
          rows={payments}
          emptyMessage="No payments found in history."
        />
      </div>

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title="Record Payment"
        description="Enter payment details for an existing service record."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Service Record</label>
              <select 
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceRecordId ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceRecordId")}
              >
                <option value="">Select service record...</option>
                {records.map((record) => (
                  <option key={record._id} value={record._id}>
                    {record.car?.plateNumber} - {record.service?.serviceName}
                  </option>
                ))}
              </select>
              {errors.serviceRecordId && <p className="text-xs font-medium text-red-500">{errors.serviceRecordId.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Payment Date</label>
              <input
                type="date"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.paymentDate ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("paymentDate")}
              />
              {errors.paymentDate && <p className="text-xs font-medium text-red-500">{errors.paymentDate.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Amount (RWF)</label>
              <input
                type="number"
                placeholder="0"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.amount ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("amount")}
              />
              {errors.amount && <p className="text-xs font-medium text-red-500">{errors.amount.message}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Received By</label>
              <input
                placeholder="Cashier or Manager name"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.receivedBy ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("receivedBy")}
              />
              {errors.receivedBy && <p className="text-xs font-medium text-red-500">{errors.receivedBy.message}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Notes</label>
              <textarea
                placeholder="Payment details (e.g. Cash, Mobile Money, Bank Transfer)..."
                rows={3}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.notes ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("notes")}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button 
              type="button" 
              onClick={() => setOpen(false)} 
              className="px-6 py-2.5 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="rounded-xl bg-blue-600 px-8 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-70"
            >
              {isSubmitting ? "Recording..." : "Record Payment"}
            </button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}

export default PaymentsPage;
