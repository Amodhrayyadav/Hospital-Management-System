import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  phone: Joi.string().min(8).max(20).optional(),
  role: Joi.string().valid("PATIENT", "HOSPITAL").default("PATIENT")
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const hospitalCreateSchema = Joi.object({
  name: Joi.string().min(3).max(120).required(),
  address: Joi.string().min(5).max(250).required(),
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
  contactNumber: Joi.string().min(8).max(20).required(),
  totalBeds: Joi.number().integer().min(0).required(),
  availableBeds: Joi.number().integer().min(0).required(),
  icuAvailable: Joi.number().integer().min(0).required(),
  emergencyBeds: Joi.number().integer().min(0).required(),
  otAvailable: Joi.number().integer().min(0).required(),
  emergencyOpen: Joi.boolean().required(),
  hospitalAdminUserId: Joi.string().uuid().optional().allow(null)
});

export const hospitalUpdateSchema = Joi.object({
  name: Joi.string().min(3).max(120),
  address: Joi.string().min(5).max(250),
  latitude: Joi.number().min(-90).max(90),
  longitude: Joi.number().min(-180).max(180),
  contactNumber: Joi.string().min(8).max(20),
  totalBeds: Joi.number().integer().min(0),
  availableBeds: Joi.number().integer().min(0),
  icuAvailable: Joi.number().integer().min(0),
  emergencyBeds: Joi.number().integer().min(0),
  otAvailable: Joi.number().integer().min(0),
  emergencyOpen: Joi.boolean(),
  hospitalAdminUserId: Joi.string().uuid().allow(null)
});

export const departmentSchema = Joi.object({
  name: Joi.string().min(2).max(120).required()
});

export const doctorSchema = Joi.object({
  name: Joi.string().min(2).max(120).required(),
  specialization: Joi.string().min(2).max(120).required(),
  qualification: Joi.string().max(200).optional().allow("", null),
  experience: Joi.number().integer().min(0).optional(),
  availableDays: Joi.string().min(2).max(100).required(),
  timeSlots: Joi.string().min(2).max(200).required(),
  isAvailable: Joi.boolean().optional(),
  departmentId: Joi.string().uuid().required(),
  hospitalId: Joi.string().uuid().required()
});

export const appointmentCreateSchema = Joi.object({
  hospitalId: Joi.string().uuid().required(),
  departmentId: Joi.string().uuid().required(),
  doctorId: Joi.string().uuid().required(),
  date: Joi.date().iso().required(),
  timeSlot: Joi.string().min(2).max(50).required()
});

export const appointmentStatusSchema = Joi.object({
  status: Joi.string().valid("PENDING", "CONFIRMED", "COMPLETED", "CANCELLED").required()
});

export const ambulanceSchema = Joi.object({
  vehicleNo: Joi.string().min(3).max(50).required(),
  driverName: Joi.string().min(2).max(120).required(),
  driverPhone: Joi.string().min(8).max(20).required(),
  status: Joi.string().valid("AVAILABLE", "ON_DUTY", "MAINTENANCE").optional(),
  latitude: Joi.number().min(-90).max(90).optional(),
  longitude: Joi.number().min(-180).max(180).optional()
});

export const emergencyTriggerSchema = Joi.object({
  triggerType: Joi.string().min(2).max(50).required(),
  reportedBy: Joi.string().min(2).max(120).required(),
  patientName: Joi.string().max(120).optional().allow("", null),
  emergencyType: Joi.string().min(2).max(120).required(),
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
  address: Joi.string().max(250).optional().allow("", null)
});

export const emergencyStatusSchema = Joi.object({
  status: Joi.string().valid("REPORTED", "AMBULANCE_DISPATCHED", "PATIENT_PICKED", "ADMITTED", "RESOLVED").required()
});

export const adminCreateUserSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  phone: Joi.string().min(8).max(20).optional(),
  role: Joi.string().valid("PATIENT", "HOSPITAL", "ADMIN").required()
});

export const prescriptionSchema = Joi.object({
  appointmentId: Joi.string().uuid().required(),
  patientId: Joi.string().uuid().required(),
  medicine: Joi.string().min(2).max(200).required(),
  dosage: Joi.string().min(1).max(120).required(),
  notes: Joi.string().max(500).optional().allow("", null)
});

export const medicalRecordSchema = Joi.object({
  patientId: Joi.string().uuid().required(),
  diagnosis: Joi.string().min(2).max(250).required(),
  testReports: Joi.string().max(500).optional().allow("", null),
  treatmentDetails: Joi.string().max(500).optional().allow("", null)
});

export const paymentSchema = Joi.object({
  appointmentId: Joi.string().uuid().required(),
  amount: Joi.number().min(0).required(),
  method: Joi.string().min(2).max(50).required()
});
