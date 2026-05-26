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
import { formatCurrency } from "../utils/formatters";

const schema = z.object({
  serviceCode: z.string().trim().min(3, "Code must be at least 3 chars").max(15),
  serviceName: z.string().trim().min(3, "Name is too short").max(80),
  servicePrice: z.coerce.number().min(0, "Price cannot be negative"),
  serviceDescription: z.string().trim().min(10, "Description must be at least 10 chars").max(500),
});

function ServicesPage() {
  const [services, setServices] = useState([]);
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const loadServices = async () => {
    try {
      const response = await api.get("services");
      setServices(response.data.data);
    } catch (error) {
      toast.error("Failed to load services catalog");
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const onSubmit = async (values) => {
    try {
      await api.post("services", values);
      toast.success("Service created successfully");
      reset();
      setOpen(false);
      loadServices();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to save service"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Repair Services</h1>
          <p className="text-slate-500 text-sm">Manage your workshop service catalog.</p>
        </div>
        <button 
          type="button" 
          onClick={() => setOpen(true)} 
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Define New Service
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50">
        <DataTable
          columns={[
            { key: "serviceCode", label: "Code" },
            { key: "serviceName", label: "Service Name" },
            { key: "servicePrice", label: "Price", render: (row) => (
              <span className="font-bold text-slate-900">{formatCurrency(row.servicePrice)}</span>
            )},
            { key: "serviceDescription", label: "Description" },
          ]}
          rows={services}
          emptyMessage="No services defined yet."
        />
      </div>

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title="Define Service"
        description="Add a new service item to your workshop catalog."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Service Code</label>
              <input
                placeholder="SRV-001"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceCode ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceCode")}
              />
              {errors.serviceCode && <p className="text-xs font-medium text-red-500">{errors.serviceCode.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Service Name</label>
              <input
                placeholder="e.g. Engine Diagnostics"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceName ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceName")}
              />
              {errors.serviceName && <p className="text-xs font-medium text-red-500">{errors.serviceName.message}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Service Price (RWF)</label>
              <input
                type="number"
                placeholder="50000"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.servicePrice ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("servicePrice")}
              />
              {errors.servicePrice && <p className="text-xs font-medium text-red-500">{errors.servicePrice.message}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Description</label>
              <textarea
                placeholder="Describe the service details..."
                rows={4}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceDescription ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceDescription")}
              />
              {errors.serviceDescription && <p className="text-xs font-medium text-red-500">{errors.serviceDescription.message}</p>}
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
              {isSubmitting ? "Saving..." : "Create Service"}
            </button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}

export default ServicesPage;
