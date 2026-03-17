import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";

const getHospitalForAdmin = async (userId: string) => {
  return prisma.hospital.findFirst({ where: { hospitalAdminUserId: userId } });
};

export const getMyHospital = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  return res.status(StatusCodes.OK).json(hospital);
};

export const updateHospital = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const updated = await prisma.hospital.update({ where: { id: hospital.id }, data: req.body });
  return res.status(StatusCodes.OK).json(updated);
};

export const listDepartments = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const departments = await prisma.department.findMany({ where: { hospitalId: hospital.id } });
  return res.status(StatusCodes.OK).json(departments);
};

export const createDepartment = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const department = await prisma.department.create({
    data: { name: req.body.name, hospitalId: hospital.id }
  });

  return res.status(StatusCodes.CREATED).json(department);
};

export const listDoctors = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const doctors = await prisma.doctor.findMany({ where: { hospitalId: hospital.id }, include: { department: true } });
  return res.status(StatusCodes.OK).json(doctors);
};

export const createDoctor = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const doctor = await prisma.doctor.create({
    data: {
      ...req.body,
      hospitalId: hospital.id
    }
  });

  return res.status(StatusCodes.CREATED).json(doctor);
};

export const listAppointments = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const appointments = await prisma.appointment.findMany({
    where: { hospitalId: hospital.id },
    include: { patient: true, doctor: true, department: true },
    orderBy: { createdAt: "desc" }
  });

  return res.status(StatusCodes.OK).json(appointments);
};

export const updateAppointmentStatus = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const id = String(req.params.id);
  const appointment = await prisma.appointment.findUnique({ where: { id } });
  if (!appointment || appointment.hospitalId !== hospital.id) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Appointment not found" });
  }

  const updated = await prisma.appointment.update({ where: { id }, data: { status: req.body.status } });
  return res.status(StatusCodes.OK).json(updated);
};

export const listAmbulances = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const ambulances = await prisma.ambulance.findMany({ where: { hospitalId: hospital.id } });
  return res.status(StatusCodes.OK).json(ambulances);
};

export const createAmbulance = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const ambulance = await prisma.ambulance.create({
    data: { ...req.body, hospitalId: hospital.id }
  });
  return res.status(StatusCodes.CREATED).json(ambulance);
};

export const listEmergencies = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const events = await prisma.emergencyEvent.findMany({
    where: { assignedHospitalId: hospital.id },
    orderBy: { reportedAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(events);
};

export const updateEmergencyStatus = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const id = String(req.params.id);
  const event = await prisma.emergencyEvent.findUnique({ where: { id } });
  if (!event || event.assignedHospitalId !== hospital.id) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Emergency not found" });
  }

  const updated = await prisma.emergencyEvent.update({ where: { id }, data: { status: req.body.status } });
  return res.status(StatusCodes.OK).json(updated);
};

export const createPrescription = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const { appointmentId, patientId, medicine, dosage, notes } = req.body as {
    appointmentId: string;
    patientId: string;
    medicine: string;
    dosage: string;
    notes?: string;
  };

  const appointment = await prisma.appointment.findUnique({ where: { id: appointmentId } });
  if (!appointment || appointment.hospitalId !== hospital.id) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Appointment not found" });
  }

  const prescription = await prisma.prescription.create({
    data: {
      appointmentId,
      doctorId: appointment.doctorId,
      patientId,
      medicine,
      dosage,
      notes: notes || null
    }
  });

  return res.status(StatusCodes.CREATED).json(prescription);
};

export const createMedicalRecord = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const hospital = await getHospitalForAdmin(userId);
  if (!hospital) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Hospital not assigned" });
  }

  const { patientId, diagnosis, testReports, treatmentDetails } = req.body as {
    patientId: string;
    diagnosis: string;
    testReports?: string;
    treatmentDetails?: string;
  };

  const record = await prisma.medicalRecord.create({
    data: {
      patientId,
      hospitalId: hospital.id,
      diagnosis,
      testReports: testReports || null,
      treatmentDetails: treatmentDetails || null
    }
  });

  return res.status(StatusCodes.CREATED).json(record);
};
