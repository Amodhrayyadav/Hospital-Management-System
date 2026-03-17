"use client";

import { FormEvent, useEffect, useState } from "react";
import { RoleGuard } from "@/components/RoleGuard";
import { useAuth } from "@/components/AuthProvider";
import { apiRequest } from "@/lib/api";
import { Ambulance, Appointment, Department, Doctor, EmergencyEvent, Hospital } from "@/types";

function SuperAdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    latitude: "12.9716",
    longitude: "77.5946",
    contactNumber: "",
    totalBeds: "100",
    availableBeds: "30",
    icuAvailable: "5",
    emergencyBeds: "10",
    otAvailable: "2",
    emergencyOpen: true
  });
  const [userForm, setUserForm] = useState({ name: "", email: "", password: "", phone: "", role: "PATIENT" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    const [statsData, hospitalData, usersData] = await Promise.all([
      apiRequest("/api/admin/stats"),
      apiRequest<Hospital[]>("/api/admin/hospitals"),
      apiRequest<any[]>("/api/admin/users")
    ]);
    setStats(statsData);
    setHospitals(hospitalData);
    setUsers(usersData);
  };

  useEffect(() => {
    load().catch((err) => setError((err as Error).message));
  }, []);

  const createHospital = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await apiRequest("/api/admin/hospitals", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
          totalBeds: Number(form.totalBeds),
          availableBeds: Number(form.availableBeds),
          icuAvailable: Number(form.icuAvailable),
          emergencyBeds: Number(form.emergencyBeds),
          otAvailable: Number(form.otAvailable)
        })
      });
      setMessage("Hospital created.");
      await load();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const createUser = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await apiRequest("/api/admin/users", {
        method: "POST",
        body: JSON.stringify(userForm)
      });
      setMessage("User created.");
      setUserForm({ name: "", email: "", password: "", phone: "", role: "PATIENT" });
      await load();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Super Admin Dashboard</h1>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {message ? <p className="text-sm text-green-700">{message}</p> : null}

      {stats ? (
        <div className="grid gap-3 md:grid-cols-4">
        <div className="card p-4">Hospitals: {stats.totalHospitals}</div>
        <div className="card p-4">Patients: {stats.totalPatients}</div>
        <div className="card p-4">Hospital Admins: {stats.totalHospitalAdmins}</div>
        <div className="card p-4">Active Emergencies: {stats.activeEmergencies}</div>
      </div>
      ) : null}

      <div className="card p-5">
        <h2 className="font-semibold">Create Hospital</h2>
        <form onSubmit={createHospital} className="mt-3 grid gap-2 md:grid-cols-3">
          <input className="rounded border px-2 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Contact" value={form.contactNumber} onChange={(e) => setForm((p) => ({ ...p, contactNumber: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Latitude" value={form.latitude} onChange={(e) => setForm((p) => ({ ...p, latitude: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Longitude" value={form.longitude} onChange={(e) => setForm((p) => ({ ...p, longitude: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Total Beds" value={form.totalBeds} onChange={(e) => setForm((p) => ({ ...p, totalBeds: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Available Beds" value={form.availableBeds} onChange={(e) => setForm((p) => ({ ...p, availableBeds: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="ICU" value={form.icuAvailable} onChange={(e) => setForm((p) => ({ ...p, icuAvailable: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Emergency Beds" value={form.emergencyBeds} onChange={(e) => setForm((p) => ({ ...p, emergencyBeds: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="OT" value={form.otAvailable} onChange={(e) => setForm((p) => ({ ...p, otAvailable: e.target.value }))} required />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.emergencyOpen} onChange={(e) => setForm((p) => ({ ...p, emergencyOpen: e.target.checked }))} /> Emergency Open
          </label>
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Create</button>
        </form>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold">Create User</h2>
        <form onSubmit={createUser} className="mt-3 grid gap-2 md:grid-cols-3">
          <input className="rounded border px-2 py-2" placeholder="Name" value={userForm.name} onChange={(e) => setUserForm((p) => ({ ...p, name: e.target.value }))} required />
          <input className="rounded border px-2 py-2" type="email" placeholder="Email" value={userForm.email} onChange={(e) => setUserForm((p) => ({ ...p, email: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Phone" value={userForm.phone} onChange={(e) => setUserForm((p) => ({ ...p, phone: e.target.value }))} />
          <input className="rounded border px-2 py-2" type="password" placeholder="Password" value={userForm.password} onChange={(e) => setUserForm((p) => ({ ...p, password: e.target.value }))} required />
          <select className="rounded border px-2 py-2" value={userForm.role} onChange={(e) => setUserForm((p) => ({ ...p, role: e.target.value }))}>
            <option value="PATIENT">Patient</option>
            <option value="HOSPITAL">Hospital</option>
          </select>
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Create</button>
        </form>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold">Hospitals</h2>
        <ul className="mt-2 space-y-1">
          {hospitals.map((h) => (
            <li key={h.id} className="text-sm">{h.name} - Beds {h.availableBeds}/{h.totalBeds}</li>
          ))}
        </ul>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold">Users</h2>
        <ul className="mt-2 space-y-1">
          {users.map((u) => (
            <li key={u.id} className="text-sm">{u.name} ({u.role})</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HospitalAdminDashboard() {
  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [ambulances, setAmbulances] = useState<Ambulance[]>([]);
  const [emergencies, setEmergencies] = useState<EmergencyEvent[]>([]);
  const [deptName, setDeptName] = useState("");
  const [doctorForm, setDoctorForm] = useState({ name: "", specialization: "", qualification: "", experience: "", availableDays: "Mon-Fri", timeSlots: "09:00-12:00", departmentId: "" });
  const [ambulanceForm, setAmbulanceForm] = useState({ vehicleNo: "", driverName: "", driverPhone: "" });

  const load = async () => {
    const [hospitalData, deptData, doctorData, appointmentData, ambulanceData, emergencyData] = await Promise.all([
      apiRequest<Hospital>("/api/hospital/me"),
      apiRequest<Department[]>("/api/hospital/departments"),
      apiRequest<Doctor[]>("/api/hospital/doctors"),
      apiRequest<Appointment[]>("/api/hospital/appointments"),
      apiRequest<Ambulance[]>("/api/hospital/ambulances"),
      apiRequest<EmergencyEvent[]>("/api/hospital/emergencies")
    ]);
    setHospital(hospitalData);
    setDepartments(deptData);
    setDoctors(doctorData);
    setAppointments(appointmentData);
    setAmbulances(ambulanceData);
    setEmergencies(emergencyData);
  };

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  const createDepartment = async (event: FormEvent) => {
    event.preventDefault();
    await apiRequest("/api/hospital/departments", { method: "POST", body: JSON.stringify({ name: deptName }) });
    setDeptName("");
    load();
  };

  const createDoctor = async (event: FormEvent) => {
    event.preventDefault();
    await apiRequest("/api/hospital/doctors", { method: "POST", body: JSON.stringify({ ...doctorForm, experience: doctorForm.experience ? Number(doctorForm.experience) : undefined }) });
    load();
  };

  const createAmbulance = async (event: FormEvent) => {
    event.preventDefault();
    await apiRequest("/api/hospital/ambulances", { method: "POST", body: JSON.stringify(ambulanceForm) });
    setAmbulanceForm({ vehicleNo: "", driverName: "", driverPhone: "" });
    load();
  };

  const updateAppointment = async (id: string, status: Appointment["status"]) => {
    await apiRequest(`/api/hospital/appointments/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    load();
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Hospital Admin Dashboard</h1>
      <div className="card p-4">{hospital?.name || "Hospital"}</div>

      <form onSubmit={createDepartment} className="card p-4">
        <h2 className="font-semibold">Add Department</h2>
        <div className="mt-2 flex gap-2">
          <input className="rounded border px-2 py-2" placeholder="Department name" value={deptName} onChange={(e) => setDeptName(e.target.value)} required />
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Add</button>
        </div>
      </form>

      <form onSubmit={createDoctor} className="card p-4">
        <h2 className="font-semibold">Add Doctor</h2>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          <input className="rounded border px-2 py-2" placeholder="Name" value={doctorForm.name} onChange={(e) => setDoctorForm((p) => ({ ...p, name: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Specialization" value={doctorForm.specialization} onChange={(e) => setDoctorForm((p) => ({ ...p, specialization: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Qualification" value={doctorForm.qualification} onChange={(e) => setDoctorForm((p) => ({ ...p, qualification: e.target.value }))} />
          <input className="rounded border px-2 py-2" placeholder="Experience" value={doctorForm.experience} onChange={(e) => setDoctorForm((p) => ({ ...p, experience: e.target.value }))} />
          <input className="rounded border px-2 py-2" placeholder="Days" value={doctorForm.availableDays} onChange={(e) => setDoctorForm((p) => ({ ...p, availableDays: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Time slots" value={doctorForm.timeSlots} onChange={(e) => setDoctorForm((p) => ({ ...p, timeSlots: e.target.value }))} required />
          <select className="rounded border px-2 py-2" value={doctorForm.departmentId} onChange={(e) => setDoctorForm((p) => ({ ...p, departmentId: e.target.value }))} required>
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Add Doctor</button>
        </div>
      </form>

      <form onSubmit={createAmbulance} className="card p-4">
        <h2 className="font-semibold">Add Ambulance</h2>
        <div className="mt-2 grid gap-2 md:grid-cols-3">
          <input className="rounded border px-2 py-2" placeholder="Vehicle No" value={ambulanceForm.vehicleNo} onChange={(e) => setAmbulanceForm((p) => ({ ...p, vehicleNo: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Driver Name" value={ambulanceForm.driverName} onChange={(e) => setAmbulanceForm((p) => ({ ...p, driverName: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Driver Phone" value={ambulanceForm.driverPhone} onChange={(e) => setAmbulanceForm((p) => ({ ...p, driverPhone: e.target.value }))} required />
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Add Ambulance</button>
        </div>
      </form>

      <div className="card p-4">
        <h2 className="font-semibold">Appointments</h2>
        {appointments.map((a) => (
          <div key={a.id} className="mt-2 text-sm">
            {a.date} {a.timeSlot} - {a.status}
            <button className="ml-2 rounded bg-emerald-600 px-2 py-1 text-white" onClick={() => updateAppointment(a.id, "CONFIRMED")}>Confirm</button>
            <button className="ml-2 rounded bg-red-600 px-2 py-1 text-white" onClick={() => updateAppointment(a.id, "CANCELLED")}>Reject</button>
          </div>
        ))}
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">Emergencies</h2>
        {emergencies.map((e) => (
          <div key={e.id} className="mt-2 text-sm">{e.emergencyType} - {e.status}</div>
        ))}
      </div>
    </section>
  );
}

function PatientDashboard() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [paymentForm, setPaymentForm] = useState({ appointmentId: "", amount: "", method: "Cash" });
  const [appointmentForm, setAppointmentForm] = useState({ hospitalId: "", departmentId: "", doctorId: "", date: "", timeSlot: "" });

  const load = async () => {
    const [hospitalData, doctorData, appointmentData, prescriptionData, recordData] = await Promise.all([
      apiRequest<Hospital[]>("/api/patient/hospitals"),
      apiRequest<Doctor[]>("/api/patient/doctors"),
      apiRequest<Appointment[]>("/api/patient/appointments"),
      apiRequest<any[]>("/api/patient/prescriptions"),
      apiRequest<any[]>("/api/patient/medical-records")
    ]);
    setHospitals(hospitalData);
    setDoctors(doctorData);
    setAppointments(appointmentData);
    setPrescriptions(prescriptionData);
    setRecords(recordData);
  };

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  const bookAppointment = async (event: FormEvent) => {
    event.preventDefault();
    await apiRequest("/api/patient/appointments", { method: "POST", body: JSON.stringify(appointmentForm) });
    load();
  };

  const payAppointment = async (event: FormEvent) => {
    event.preventDefault();
    await apiRequest("/api/patient/payments", { method: "POST", body: JSON.stringify({ ...paymentForm, amount: Number(paymentForm.amount) }) });
    setPaymentForm({ appointmentId: "", amount: "", method: "Cash" });
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Patient Dashboard</h1>

      <div className="card p-4">
        <h2 className="font-semibold">Book Appointment</h2>
        <form onSubmit={bookAppointment} className="mt-2 grid gap-2 md:grid-cols-3">
          <select className="rounded border px-2 py-2" value={appointmentForm.hospitalId} onChange={(e) => setAppointmentForm((p) => ({ ...p, hospitalId: e.target.value }))} required>
            <option value="">Select hospital</option>
            {hospitals.map((h) => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
          <input className="rounded border px-2 py-2" placeholder="Department Id" value={appointmentForm.departmentId} onChange={(e) => setAppointmentForm((p) => ({ ...p, departmentId: e.target.value }))} required />
          <select className="rounded border px-2 py-2" value={appointmentForm.doctorId} onChange={(e) => setAppointmentForm((p) => ({ ...p, doctorId: e.target.value }))} required>
            <option value="">Select doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
            ))}
          </select>
          <input className="rounded border px-2 py-2" type="date" value={appointmentForm.date} onChange={(e) => setAppointmentForm((p) => ({ ...p, date: e.target.value }))} required />
          <input className="rounded border px-2 py-2" placeholder="Time Slot" value={appointmentForm.timeSlot} onChange={(e) => setAppointmentForm((p) => ({ ...p, timeSlot: e.target.value }))} required />
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Book</button>
        </form>
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">My Appointments</h2>
        {appointments.map((a) => (
          <div key={a.id} className="mt-2 text-sm">{a.date} {a.timeSlot} - {a.status}</div>
        ))}
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">Make Payment (Mock)</h2>
        <form onSubmit={payAppointment} className="mt-2 grid gap-2 md:grid-cols-3">
          <select className="rounded border px-2 py-2" value={paymentForm.appointmentId} onChange={(e) => setPaymentForm((p) => ({ ...p, appointmentId: e.target.value }))} required>
            <option value="">Select appointment</option>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>{a.date} {a.timeSlot}</option>
            ))}
          </select>
          <input className="rounded border px-2 py-2" placeholder="Amount" value={paymentForm.amount} onChange={(e) => setPaymentForm((p) => ({ ...p, amount: e.target.value }))} required />
          <select className="rounded border px-2 py-2" value={paymentForm.method} onChange={(e) => setPaymentForm((p) => ({ ...p, method: e.target.value }))}>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
          </select>
          <button className="rounded bg-emerald-600 px-3 py-2 text-white">Pay</button>
        </form>
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">Prescriptions</h2>
        {prescriptions.map((p) => (
          <div key={p.id} className="mt-2 text-sm">{p.medicine} - {p.dosage}</div>
        ))}
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">Medical Records</h2>
        {records.map((r) => (
          <div key={r.id} className="mt-2 text-sm">{r.diagnosis}</div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <RoleGuard roles={["ADMIN", "HOSPITAL", "PATIENT"]}>
      {user?.role === "ADMIN" ? <SuperAdminDashboard /> : null}
      {user?.role === "HOSPITAL" ? <HospitalAdminDashboard /> : null}
      {user?.role === "PATIENT" ? <PatientDashboard /> : null}
    </RoleGuard>
  );
}
