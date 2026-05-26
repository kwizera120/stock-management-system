export function formatDate(value) {
  if (!value) return "N/A";
  return new Date(value).toLocaleDateString();
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function toDateInputValue(value) {
  if (!value) return "";
  return new Date(value).toISOString().split("T")[0];
}
