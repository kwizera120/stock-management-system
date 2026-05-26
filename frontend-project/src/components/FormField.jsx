function FormField({ label, error, as = "input", className = "", children, ...props }) {
  const Component = as;

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      {children || (
        <Component 
          className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all focus:bg-white focus:outline-none focus:ring-4 ${
            error ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
          } ${className}`} 
          {...props} 
        />
      )}
      {error && <p className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}

export default FormField;
