import { Role } from "@prisma/client";
import { Router } from "express";
import {
  createAmbulance,
  createDepartment,
  createDoctor,
  createMedicalRecord,
  createPrescription,
  getMyHospital,
  listAmbulances,
  listAppointments,
  listDepartments,
  listDoctors,
  listEmergencies,
  updateAppointmentStatus,
  updateEmergencyStatus,
  updateHospital
} from "../controllers/hospitalAdmin.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/rbac.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { ambulanceSchema, appointmentStatusSchema, departmentSchema, doctorSchema, hospitalUpdateSchema, emergencyStatusSchema } from "../models/validation.js";
import { medicalRecordSchema, prescriptionSchema } from "../models/validation.js";

const router = Router();

router.use(authenticate, authorize(Role.HOSPITAL));

router.get("/me", getMyHospital);
router.patch("/me", validateBody(hospitalUpdateSchema), updateHospital);

router.get("/departments", listDepartments);
router.post("/departments", validateBody(departmentSchema), createDepartment);

router.get("/doctors", listDoctors);
router.post("/doctors", validateBody(doctorSchema), createDoctor);

router.get("/appointments", listAppointments);
router.patch("/appointments/:id", validateBody(appointmentStatusSchema), updateAppointmentStatus);

router.get("/ambulances", listAmbulances);
router.post("/ambulances", validateBody(ambulanceSchema), createAmbulance);

router.get("/emergencies", listEmergencies);
router.patch("/emergencies/:id", validateBody(emergencyStatusSchema), updateEmergencyStatus);

router.post("/prescriptions", validateBody(prescriptionSchema), createPrescription);
router.post("/medical-records", validateBody(medicalRecordSchema), createMedicalRecord);

export default router;
