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

const schema = z.object({
  plateNumber: z.string().trim().min(5, "Plate number must be at least 5 chars").max(12),
  type: z.string().trim().min(2, "Type is too short").max(50),
  model: z.string().trim().min(2, "Model is too short").max(60),
  manufacturingYear: z.coerce.number().int().min(1980).max(new Date().getFullYear() + 1),
  driverPhone: z.string().trim().regex(/^(07[2389][0-9]{7})|(\+2507[2389][0-9]{7})$/, "Invalid Rwandan phone number (07... or +2507...)"),
  mechanicName: z.string().trim().min(3, "Name is too short").max(80),
});

function CarsPage() {
  const [cars, setCars] = useState([]);
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const loadCars = async () => {
    try {
      const response = await api.get("cars");
      setCars(response.data.data);
    } catch (error) {
      toast.error("Failed to load cars inventory");
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  const onSubmit = async (values) => {
    try {
      await api.post("cars", values);
      toast.success("Vehicle registered successfully");
      reset();
      setOpen(false);
      loadCars();
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to save vehicle details"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Cars Inventory</h1>
          <p className="text-slate-500 text-sm">Register and manage customer vehicles.</p>
        </div>
        <button 
          type="button" 
          onClick={() => setOpen(true)} 
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Add New Vehicle
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm shadow-slate-200/50">
        <DataTable
          columns={[
            { key: "plateNumber", label: "Plate Number" },
            { key: "type", label: "Vehicle Type" },
            { key: "model", label: "Model" },
            { key: "manufacturingYear", label: "Year" },
            { key: "driverPhone", label: "Phone" },
            { key: "mechanicName", label: "Mechanic" },
          ]}
          rows={cars}
          emptyMessage="No vehicles found in inventory."
        />
      </div>

      <AppModal
        open={open}
        onClose={() => setOpen(false)}
        title="Register Vehicle"
        description="Enter the vehicle details below to add it to the system."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Plate Number</label>
              <input
                placeholder="RAB 123 D"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.plateNumber ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("plateNumber")}
              />
              {errors.plateNumber && <p className="text-xs font-medium text-red-500">{errors.plateNumber.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Vehicle Type</label>
              <input
                placeholder="e.g. SUV, Sedan"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.type ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("type")}
              />
              {errors.type && <p className="text-xs font-medium text-red-500">{errors.type.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Model</label>
              <input
                placeholder="e.g. Toyota RAV4"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.model ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("model")}
              />
              {errors.model && <p className="text-xs font-medium text-red-500">{errors.model.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Year</label>
              <input
                type="number"
                placeholder="2024"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.manufacturingYear ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("manufacturingYear")}
              />
              {errors.manufacturingYear && <p className="text-xs font-medium text-red-500">{errors.manufacturingYear.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Driver Phone</label>
              <input
                placeholder="078..."
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.driverPhone ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("driverPhone")}
              />
              {errors.driverPhone && <p className="text-xs font-medium text-red-500">{errors.driverPhone.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Mechanic Name</label>
              <input
                placeholder="Assigned mechanic"
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                  errors.mechanicName ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
                {...register("mechanicName")}
              />
              {errors.mechanicName && <p className="text-xs font-medium text-red-500">{errors.mechanicName.message}</p>}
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
              {isSubmitting ? "Saving..." : "Register Vehicle"}
            </button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}

export default CarsPage;
