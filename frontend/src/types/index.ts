export type Role = "ADMIN" | "HOSPITAL" | "PATIENT";

export interface Hospital {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  contactNumber: string;
  emergencyOpen: boolean;
  totalBeds: number;
  availableBeds: number;
  icuAvailable: number;
  emergencyBeds: number;
  otAvailable: number;
  hospitalAdminUserId?: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  hospitalAdminFor?: Hospital | null;
}

export interface Appointment {
  id: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  date: string;
  timeSlot: string;
  hospital?: Hospital;
  doctor?: Doctor;
  department?: Department;
}

export interface Department {
  id: string;
  name: string;
  hospitalId: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification?: string;
  experience?: number;
  availableDays: string;
  timeSlots: string;
  isAvailable: boolean;
  hospitalId: string;
  departmentId: string;
}

export interface Ambulance {
  id: string;
  vehicleNo: string;
  driverName: string;
  driverPhone: string;
  status: "AVAILABLE" | "ON_DUTY" | "MAINTENANCE";
  latitude?: number;
  longitude?: number;
  hospitalId: string;
}

export interface EmergencyEvent {
  id: string;
  status: "REPORTED" | "AMBULANCE_DISPATCHED" | "PATIENT_PICKED" | "ADMITTED" | "RESOLVED";
  emergencyType: string;
  latitude: number;
  longitude: number;
  address?: string;
  assignedHospitalId?: string;
}
