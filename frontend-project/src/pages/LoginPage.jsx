import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Car, LockKeyhole, ShieldCheck, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/getErrorMessage";

const loginSchema = z.object({
  username: z.string().trim().min(4, "Username is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

function LoginPage() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "admin",
      password: "Admin@12345",
    },
  });

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success("Welcome back!");
    } catch (error) {
      toast.error(getErrorMessage(error, "Login failed. Check your connection."));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/30">
            <Car className="h-10 w-10" />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">SmartPark</h1>
          <p className="mt-2 text-slate-500">Workshop & Stock Management System</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900">Sign In</h2>
            <p className="mt-1 text-sm text-slate-500">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  className={`w-full rounded-xl border bg-slate-50 py-3 pl-12 pr-4 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                    errors.username ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                  }`}
                  {...register("username")}
                />
              </div>
              {errors.username && <p className="text-xs font-medium text-red-500">{errors.username.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className={`w-full rounded-xl border bg-slate-50 py-3 pl-12 pr-4 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
                    errors.password ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                  }`}
                  {...register("password")}
                />
              </div>
              {errors.password && <p className="text-xs font-medium text-red-500">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 focus:outline-none focus:ring-4 focus:ring-blue-100 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  <span>Log In to System</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center text-sm text-slate-500">
          <p>© 2026 SmartPark Solutions • Rwanda</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
