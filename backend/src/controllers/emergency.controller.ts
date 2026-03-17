import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/prisma.js";
import { haversineDistanceKm } from "../utils/haversine.js";
import { getSocket } from "../services/socket.service.js";

const findHospitalsByRadius = async (lat: number, lng: number, radiusKm: number) => {
  const hospitals = await prisma.hospital.findMany({
    include: { ambulances: true }
  });

  return hospitals
    .map((hospital) => ({
      hospital,
      distanceKm: haversineDistanceKm(lat, lng, hospital.latitude, hospital.longitude)
    }))
    .filter((item) => item.distanceKm <= radiusKm);
};

export const triggerEmergency = async (req: Request, res: Response) => {
  const { triggerType, reportedBy, patientName, emergencyType, latitude, longitude, address } = req.body as {
    triggerType: string;
    reportedBy: string;
    patientName?: string;
    emergencyType: string;
    latitude: number;
    longitude: number;
    address?: string;
  };

  const radii = [10, 20, 30];
  let candidates: Array<{ hospital: any; distanceKm: number }> = [];

  for (const radius of radii) {
    candidates = await findHospitalsByRadius(latitude, longitude, radius);
    if (candidates.length > 0) {
      break;
    }
  }

  const scored = candidates
    .filter((item) => item.hospital.emergencyOpen)
    .map((item) => {
      const ambulanceAvailable = item.hospital.ambulances.some((a: any) => a.status === "AVAILABLE");
      const capacityScore = item.hospital.emergencyBeds + item.hospital.icuAvailable;
      const score = item.distanceKm * 0.7 - capacityScore * 0.2 - (ambulanceAvailable ? 5 : 0);
      return { ...item, ambulanceAvailable, score };
    })
    .sort((a, b) => a.score - b.score);

  const best = scored[0];
  if (!best) {
    return res.status(StatusCodes.SERVICE_UNAVAILABLE).json({ message: "No emergency-ready hospitals found." });
  }

  const ambulance = best.hospital.ambulances.find((a: any) => a.status === "AVAILABLE");

  const emergency = await prisma.emergencyEvent.create({
    data: {
      triggerType,
      reportedBy,
      patientName: patientName || null,
      emergencyType,
      latitude,
      longitude,
      address: address || null,
      assignedHospitalId: best.hospital.id,
      assignedAmbulanceId: ambulance ? ambulance.id : null,
      status: "REPORTED",
      reportedByUserId: req.user?.id
    },
    include: { assignedHospital: true, assignedAmbulance: true }
  });

  if (ambulance) {
    await prisma.ambulance.update({ where: { id: ambulance.id }, data: { status: "ON_DUTY" } });
  }

  const io = getSocket();
  io?.to(`hospital:${best.hospital.id}`).emit("emergency:new", emergency);
  io?.to("superadmin").emit("emergency:region", emergency);

  return res.status(StatusCodes.CREATED).json({
    emergency,
    assignedHospital: best.hospital.name,
    etaMinutes: Math.max(5, Math.round(best.distanceKm * 3))
  });
};

export const listEmergencies = async (_req: Request, res: Response) => {
  const events = await prisma.emergencyEvent.findMany({
    include: { assignedHospital: true, assignedAmbulance: true },
    orderBy: { reportedAt: "desc" }
  });
  return res.status(StatusCodes.OK).json(events);
};
