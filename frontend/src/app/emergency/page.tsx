"use client";

import { useState } from "react";
import { RoleGuard } from "@/components/RoleGuard";
import { apiRequest } from "@/lib/api";

export default function EmergencyPage() {
  const [form, setForm] = useState({
    triggerType: "SOS",
    reportedBy: "",
    patientName: "",
    emergencyType: "accident",
    latitude: "",
    longitude: "",
    address: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((p) => ({ ...p, latitude: String(pos.coords.latitude), longitude: String(pos.coords.longitude) }));
      },
      () => setError("Location permission denied")
    );
  };

  const triggerEmergency = async () => {
    setMessage("");
    setError("");
    try {
      const payload = await apiRequest<{ assignedHospital: string; etaMinutes: number }>("/api/emergency/trigger", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          latitude: Number(form.latitude),
          longitude: Number(form.longitude)
        })
      });
      setMessage(`Help dispatched from ${payload.assignedHospital}. ETA ${payload.etaMinutes} mins`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <RoleGuard roles={["ADMIN", "HOSPITAL", "PATIENT"]}>
      <section className="space-y-4">
        <h1 className="text-2xl font-bold">Emergency SOS</h1>
        <div className="rounded border bg-white p-4 space-y-2">
          <input className="w-full rounded border px-2 py-2" placeholder="Your name" value={form.reportedBy} onChange={(e) => setForm((p) => ({ ...p, reportedBy: e.target.value }))} />
          <input className="w-full rounded border px-2 py-2" placeholder="Patient name (optional)" value={form.patientName} onChange={(e) => setForm((p) => ({ ...p, patientName: e.target.value }))} />
          <input className="w-full rounded border px-2 py-2" placeholder="Emergency type" value={form.emergencyType} onChange={(e) => setForm((p) => ({ ...p, emergencyType: e.target.value }))} />
          <input className="w-full rounded border px-2 py-2" placeholder="Latitude" value={form.latitude} onChange={(e) => setForm((p) => ({ ...p, latitude: e.target.value }))} />
          <input className="w-full rounded border px-2 py-2" placeholder="Longitude" value={form.longitude} onChange={(e) => setForm((p) => ({ ...p, longitude: e.target.value }))} />
          <input className="w-full rounded border px-2 py-2" placeholder="Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
          <div className="flex gap-2">
            <button onClick={detectLocation} className="rounded bg-slate-700 px-3 py-2 text-white">Detect Location</button>
            <button onClick={triggerEmergency} className="rounded bg-red-600 px-3 py-2 text-white">Send SOS</button>
          </div>
        </div>
        {message ? <p className="text-sm text-green-700">{message}</p> : null}
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </section>
    </RoleGuard>
  );
}
