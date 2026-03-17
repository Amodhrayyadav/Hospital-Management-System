"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { LoadingState } from "@/components/LoadingState";

export default function HomePage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingState label="Loading" />;
  }

  if (!user) {
    return (
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--accent)]">CRHMS Platform</p>
          <h1 className="text-5xl font-semibold text-[var(--text)]">Centralized Regional Hospital Management System</h1>
          <p className="text-lg text-[var(--muted)]">
            Manage multiple hospitals in one real-time network with emergency response, appointments, and resource visibility.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/login" className="rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white">
              Login
            </Link>
            <Link href="/register" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold">
              Register
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card p-4">
              <p className="text-sm text-slate-500">Hospitals Connected</p>
              <p className="mt-2 text-2xl font-semibold">5+</p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-slate-500">Emergency SLA</p>
              <p className="mt-2 text-2xl font-semibold">10 mins</p>
            </div>
            <div className="card p-4">
              <p className="text-sm text-slate-500">Live Capacity</p>
              <p className="mt-2 text-2xl font-semibold">Real-time</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-3xl p-8">
          <h2 className="text-xl font-semibold">Role-based Access</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>Super Admin controls regional hospitals and analytics.</li>
            <li>Hospital Admin manages doctors, beds, ambulances.</li>
            <li>Patients book appointments and trigger SOS.</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Realtime Emergency Flow</p>
            <p className="mt-2 text-sm">Incident → Auto-assign → Ambulance dispatch → Admission</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold text-[var(--text)]">Welcome, {user.name}</h1>
      <p className="text-[var(--muted)]">Role: {user.role}</p>
      <Link href="/dashboard" className="rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white">
        Open Dashboard
      </Link>
    </section>
  );
}
