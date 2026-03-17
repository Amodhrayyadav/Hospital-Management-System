import { Hospital } from "@prisma/client";
import { haversineDistanceKm } from "../utils/haversine.js";

export type RecommendedHospital = Hospital & {
  distanceKm: number;
  priorityScore: number;
};

export const rankEmergencyHospitals = (
  hospitals: Hospital[],
  userLat: number,
  userLng: number,
  limit = 3
): RecommendedHospital[] => {
  return hospitals
    .map((hospital) => {
      const distanceKm = haversineDistanceKm(userLat, userLng, hospital.latitude, hospital.longitude);
      const availabilityWeight = hospital.availableBeds > 0 ? 1 : 0;
      const icuWeight = hospital.icuAvailable > 0 ? 1 : 0;

      const priorityScore =
        distanceKm * 0.6 +
        (1 - availabilityWeight) * 25 +
        (1 - icuWeight) * 20 +
        Math.max(0, 5 - hospital.icuAvailable) * 0.4;

      return { ...hospital, distanceKm, priorityScore };
    })
    .sort((a, b) => {
      if (a.priorityScore !== b.priorityScore) {
        return a.priorityScore - b.priorityScore;
      }
      if (a.availableBeds !== b.availableBeds) {
        return b.availableBeds - a.availableBeds;
      }
      if (a.icuAvailable !== b.icuAvailable) {
        return b.icuAvailable - a.icuAvailable;
      }
      return a.distanceKm - b.distanceKm;
    })
    .slice(0, limit);
};
