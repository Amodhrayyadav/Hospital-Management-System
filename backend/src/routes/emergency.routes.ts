import { Router } from "express";
import { triggerEmergency } from "../controllers/emergency.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { emergencyTriggerSchema } from "../models/validation.js";

const router = Router();

router.post("/trigger", validateBody(emergencyTriggerSchema), triggerEmergency);

export default router;
