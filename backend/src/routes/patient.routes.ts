import { Role } from "@prisma/client";
import { Router } from "express";
import {
  cancelAppointment,
  createAppointment,
  createPayment,
  listAppointments,
  listDoctors,
  listHospitals,
  listMedicalRecords,
  listPrescriptions
} from "../controllers/patient.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/rbac.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { appointmentCreateSchema, paymentSchema } from "../models/validation.js";

const router = Router();

router.get("/hospitals", listHospitals);
router.get("/doctors", listDoctors);

router.use(authenticate, authorize(Role.PATIENT));
router.post("/appointments", validateBody(appointmentCreateSchema), createAppointment);
router.get("/appointments", listAppointments);
router.patch("/appointments/:id/cancel", cancelAppointment);
router.get("/prescriptions", listPrescriptions);
router.get("/medical-records", listMedicalRecords);
router.post("/payments", validateBody(paymentSchema), createPayment);

export default router;
