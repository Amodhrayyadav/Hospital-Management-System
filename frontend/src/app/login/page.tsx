"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { apiRequest } from "@/lib/api";
import { User } from "@/types";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = await apiRequest<{ token: string; user: User }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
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
        <h1 className="text-4xl font-semibold">Welcome back</h1>
        <p className="text-[var(--muted)]">Access the CRHMS console with your credentials.</p>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Support</p>
          <p className="mt-2 text-sm">If you need access, contact your Super Admin.</p>
        </div>
      </div>
      <form onSubmit={onSubmit} className="glass rounded-3xl p-8 space-y-4">
        <h2 className="text-2xl font-semibold text-[var(--text)]">Login</h2>
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button disabled={loading} className="w-full rounded-full bg-[var(--brand)] px-4 py-3 font-semibold text-white">
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </section>
  );
}
