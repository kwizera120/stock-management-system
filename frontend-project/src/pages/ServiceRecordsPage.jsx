import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import api from "../api/client";
import AppModal from "../components/AppModal";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../utils/getErrorMessage";
import { formatCurrency, formatDate, toDateInputValue } from "../utils/formatters";

const schema = z.object({
  carId: z.string().min(1, "Vehicle is required"),
  serviceId: z.string().min(1, "Service type is required"),
  serviceDate: z.string().min(1, "Service date is required"),
  amountPaid: z.coerce.number().min(0, "Amount cannot be negative"),
  paymentDate: z.string().optional(),
  notes: z.string().max(500, "Notes too long").optional(),
});

function ServiceRecordsPage() {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      amountPaid: 0,
    },
  });

  const loadDependencies = async () => {
    try {
      const [recordsResponse, carsResponse, servicesResponse] = await Promise.all([
        api.get("service-records"),
        api.get("cars"),
        api.get("services"),
      ]);

      setRecords(recordsResponse.data.data);
      setCars(carsResponse.data.data);
      setServices(servicesResponse.data.data);
    } catch (error) {
      toast.error("Failed to load workshop data");
    }
  };

  useEffect(() => {
    loadDependencies();
  }, []);

  const openCreate = () => {
    setEditing(null);
    reset({ amountPaid: 0, carId: "", serviceId: "", serviceDate: "", paymentDate: "", notes: "" });
    setOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    reset({
      carId: record.car?._id || "",
      serviceId: record.service?._id || "",
      serviceDate: toDateInputValue(record.serviceDate),
      amountPaid: record.amountPaid,
      paymentDate: toDateInputValue(record.paymentDate),
      notes: record.notes || "",
    });
    setOpen(true);
  };

  const onSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        paymentDate: values.paymentDate || null,
      };

      if (editing) {
        await api.patch(`service-records/${editing._id}`, payload);
        toast.success("Service record updated successfully");
      } else {
        await api.post("service-records", payload);
        toast.success("Service record created successfully");
      }

      setOpen(false);
      reset();
      loadDependencies();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to save service record"));
    }
  };

  const handleDelete = async (record) => {
    if (!window.confirm(`Are you sure you want to delete the record for ${record.car?.plateNumber}?`)) return;
    try {
      await api.delete(`service-records/${record._id}`);
      toast.success("Record deleted successfully");
      loadDependencies();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to delete record"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Service Records</h1>
          <p className="text-slate-500 text-sm">Track vehicle maintenance and repairs.</p>
        </div>
        <button 
          type="button" 
          onClick={openCreate} 
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Add Service Record
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50">
        <DataTable
          columns={[
            { key: "plateNumber", label: "Plate", render: (row) => <span className="font-semibold text-slate-900">{row.car?.plateNumber}</span> },
            { key: "serviceName", label: "Service Type", render: (row) => row.service?.serviceName },
            { key: "serviceDate", label: "Date", render: (row) => formatDate(row.serviceDate) },
            { key: "servicePrice", label: "Cost", render: (row) => formatCurrency(row.service?.servicePrice) },
            { key: "amountPaid", label: "Paid", render: (row) => <span className="font-medium text-emerald-600">{formatCurrency(row.amountPaid)}</span> },
            { key: "paymentStatus", label: "Status", render: (row) => <StatusBadge status={row.paymentStatus} /> },
          ]}
          rows={records}
          emptyMessage="No service records found."
          renderActions={(row) => (
            <div className="flex items-center gap-2">
              <button 
                type="button" 
                onClick={() => openEdit(row)} 
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(row)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-red-200 hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        />
      </div>

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Update Record" : "New Service Record"}
        description="Fill in the service details for the vehicle."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Vehicle</label>
              <select 
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.carId ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("carId")}
              >
                <option value="">Select vehicle...</option>
                {cars.map((car) => (
                  <option key={car._id} value={car._id}>
                    {car.plateNumber} - {car.model}
                  </option>
                ))}
              </select>
              {errors.carId && <p className="text-xs font-medium text-red-500">{errors.carId.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Service Type</label>
              <select 
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceId ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceId")}
              >
                <option value="">Select service...</option>
                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.serviceName}
                  </option>
                ))}
              </select>
              {errors.serviceId && <p className="text-xs font-medium text-red-500">{errors.serviceId.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Service Date</label>
              <input
                type="date"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.serviceDate ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("serviceDate")}
              />
              {errors.serviceDate && <p className="text-xs font-medium text-red-500">{errors.serviceDate.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Initial Payment (RWF)</label>
              <input
                type="number"
                placeholder="0"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.amountPaid ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("amountPaid")}
              />
              {errors.amountPaid && <p className="text-xs font-medium text-red-500">{errors.amountPaid.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Payment Date (Optional)</label>
              <input
                type="date"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.paymentDate ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("paymentDate")}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-semibold text-slate-700">Service Notes</label>
              <textarea
                placeholder="Additional details about the repair..."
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
              {isSubmitting ? "Saving..." : editing ? "Update Record" : "Save Record"}
            </button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}

export default ServiceRecordsPage;
