import { Role } from "@prisma/client";
import { Router } from "express";
import {
  createHospital,
  listHospitals,
  updateHospital,
  deleteHospital,
  createUser,
  listUsers,
  regionStats,
  listEmergencies,
  listDoctors,
  createDoctor
} from "../controllers/admin.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/rbac.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { adminCreateUserSchema, doctorSchema, hospitalCreateSchema, hospitalUpdateSchema } from "../models/validation.js";

const router = Router();

router.use(authenticate, authorize(Role.ADMIN));

router.get("/hospitals", listHospitals);
router.post("/hospitals", validateBody(hospitalCreateSchema), createHospital);
router.patch("/hospitals/:id", validateBody(hospitalUpdateSchema), updateHospital);
router.delete("/hospitals/:id", deleteHospital);

router.get("/users", listUsers);
router.post("/users", validateBody(adminCreateUserSchema), createUser);

router.get("/stats", regionStats);
router.get("/emergencies", listEmergencies);
router.get("/doctors", listDoctors);
router.post("/doctors", validateBody(doctorSchema), createDoctor);

export default router;
