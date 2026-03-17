"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { apiRequest } from "@/lib/api";
import { Role, User } from "@/types";

export default function RegisterPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", role: "PATIENT" as Role });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = await apiRequest<{ token: string; user: User }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
      });
      login(payload.token, payload.user);
      router.push("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold">Get onboard</h1>
        <p className="text-[var(--muted)]">Create a patient account or hospital admin access.</p>
      </div>
      <form onSubmit={onSubmit} className="glass rounded-3xl p-8 space-y-4">
        <h2 className="text-2xl font-semibold text-[var(--text)]">Create Account</h2>
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required />
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} required />
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} required />
        <select className="w-full rounded-xl border border-slate-200 px-4 py-3" value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value as Role }))}>
        <option value="PATIENT">Patient</option>
        <option value="HOSPITAL">Hospital</option>
        </select>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button disabled={loading} className="w-full rounded-full bg-[var(--brand)] px-4 py-3 font-semibold text-white">
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </section>
  );
}
