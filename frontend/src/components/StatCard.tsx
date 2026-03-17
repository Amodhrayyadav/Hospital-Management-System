export function StatCard({ label, value, tone = "default" }: { label: string; value: string | number; tone?: "default" | "danger" }) {
  return (
    <div className={`rounded-xl border p-4 ${tone === "danger" ? "border-red-200 bg-red-50" : "border-slate-200 bg-white"}`}>
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-2xl font-bold ${tone === "danger" ? "text-red-700" : "text-[var(--brand-dark)]"}`}>{value}</p>
    </div>
  );
}
