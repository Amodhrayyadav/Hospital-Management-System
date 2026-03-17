import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";

export const createHospital = async (req: Request, res: Response) => {
  const hospital = await prisma.hospital.create({ data: req.body });
  return res.status(StatusCodes.CREATED).json(hospital);
};

export const listHospitals = async (_req: Request, res: Response) => {
  const hospitals = await prisma.hospital.findMany({
    include: {
      hospitalAdmin: { select: { id: true, name: true, email: true, phone: true } }
    },
    orderBy: { createdAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(hospitals);
};

export const updateHospital = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  const hospital = await prisma.hospital.update({ where: { id }, data: req.body });
  return res.status(StatusCodes.OK).json(hospital);
};

export const deleteHospital = async (req: Request, res: Response) => {
  const id = String(req.params.id);
  await prisma.hospital.delete({ where: { id } });
  return res.status(StatusCodes.NO_CONTENT).send();
};

export const createUser = async (req: Request, res: Response) => {
  const { name, email, password, phone, role } = req.body as {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: "PATIENT" | "HOSPITAL" | "ADMIN";
  };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(StatusCodes.CONFLICT).json({ message: "Email already in use" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, phone, role },
    select: { id: true, name: true, email: true, role: true, phone: true, createdAt: true }
  });

  return res.status(StatusCodes.CREATED).json(user);
};

export const listUsers = async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, phone: true, createdAt: true },
    orderBy: { createdAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(users);
};

export const regionStats = async (_req: Request, res: Response) => {
  const [totalHospitals, totalPatients, totalHospitalAdmins, totalAdmins, totalAppointments, activeEmergencies] = await Promise.all([
    prisma.hospital.count(),
    prisma.user.count({ where: { role: "PATIENT" } }),
    prisma.user.count({ where: { role: "HOSPITAL" } }),
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.appointment.count(),
    prisma.emergencyEvent.count({ where: { status: { in: ["REPORTED", "AMBULANCE_DISPATCHED", "PATIENT_PICKED"] } } })
  ]);

  return res.status(StatusCodes.OK).json({
    totalHospitals,
    totalPatients,
    totalHospitalAdmins,
    totalAdmins,
    totalAppointments,
    activeEmergencies
  });
};

export const listEmergencies = async (_req: Request, res: Response) => {
  const events = await prisma.emergencyEvent.findMany({
    include: { assignedHospital: true, assignedAmbulance: true },
    orderBy: { reportedAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(events);
};

export const listDoctors = async (_req: Request, res: Response) => {
  const doctors = await prisma.doctor.findMany({
    include: { hospital: true, department: true },
    orderBy: { createdAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(doctors);
};

export const createDoctor = async (req: Request, res: Response) => {
  const doctor = await prisma.doctor.create({ data: req.body });
  return res.status(StatusCodes.CREATED).json(doctor);
};
