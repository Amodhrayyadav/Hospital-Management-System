import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";

export const listHospitals = async (_req: Request, res: Response) => {
  const hospitals = await prisma.hospital.findMany({ orderBy: { name: "asc" } });
  return res.status(StatusCodes.OK).json(hospitals);
};

export const listDoctors = async (req: Request, res: Response) => {
  const { hospitalId, departmentId, specialization } = req.query as {
    hospitalId?: string;
    departmentId?: string;
    specialization?: string;
  };

  const doctors = await prisma.doctor.findMany({
    where: {
      hospitalId: hospitalId || undefined,
      departmentId: departmentId || undefined,
      specialization: specialization || undefined,
      isAvailable: true
    },
    include: { hospital: true, department: true }
  });

  return res.status(StatusCodes.OK).json(doctors);
};

export const createAppointment = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const { hospitalId, departmentId, doctorId, date, timeSlot } = req.body as {
    hospitalId: string;
    departmentId: string;
    doctorId: string;
    date: string;
    timeSlot: string;
  };

  const appointment = await prisma.appointment.create({
    data: {
      patientId: userId,
      hospitalId,
      departmentId,
      doctorId,
      date: new Date(date),
      timeSlot,
      status: "PENDING"
    }
  });

  return res.status(StatusCodes.CREATED).json(appointment);
};

export const listAppointments = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const appointments = await prisma.appointment.findMany({
    where: { patientId: userId },
    include: { hospital: true, doctor: true, department: true },
    orderBy: { createdAt: "desc" }
  });

  return res.status(StatusCodes.OK).json(appointments);
};

export const cancelAppointment = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const id = String(req.params.id);
  const appointment = await prisma.appointment.findUnique({ where: { id } });
  if (!appointment || appointment.patientId !== userId) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Appointment not found" });
  }

  const updated = await prisma.appointment.update({ where: { id }, data: { status: "CANCELLED" } });
  return res.status(StatusCodes.OK).json(updated);
};

export const listPrescriptions = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const prescriptions = await prisma.prescription.findMany({
    where: { patientId: userId },
    include: { doctor: true, appointment: true },
    orderBy: { createdAt: "desc" }
  });

  return res.status(StatusCodes.OK).json(prescriptions);
};

export const listMedicalRecords = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const records = await prisma.medicalRecord.findMany({
    where: { patientId: userId },
    include: { hospital: true },
    orderBy: { createdAt: "desc" }
  });

  return res.status(StatusCodes.OK).json(records);
};

export const createPayment = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const { appointmentId, amount, method } = req.body as { appointmentId: string; amount: number; method: string };

  const appointment = await prisma.appointment.findUnique({ where: { id: appointmentId } });
  if (!appointment || appointment.patientId !== userId) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "Appointment not found" });
  }

  const payment = await prisma.payment.create({
    data: {
      appointmentId,
      amount,
      method,
      status: "PAID"
    }
  });

  return res.status(StatusCodes.CREATED).json(payment);
};
