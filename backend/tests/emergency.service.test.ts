import { describe, expect, it } from "vitest";
import { rankEmergencyHospitals } from "../src/services/emergency.service.js";

describe("rankEmergencyHospitals", () => {
  it("returns max 3 hospitals sorted by weighted priority", () => {
    const data: any[] = [
      {
        id: "1",
        name: "Near Good",
        address: "A",
        latitude: 12.97,
        longitude: 77.59,
        totalBeds: 100,
        availableBeds: 10,
        icuAvailable: 5,
        ventilatorsAvailable: 2,
        emergencyStatus: true,
        contactNumber: "1",
        registrationApproved: true,
        staffUserId: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "2",
        name: "Near No ICU",
        address: "B",
        latitude: 12.971,
        longitude: 77.591,
        totalBeds: 100,
        availableBeds: 10,
        icuAvailable: 0,
        ventilatorsAvailable: 2,
        emergencyStatus: true,
        contactNumber: "2",
        registrationApproved: true,
        staffUserId: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "3",
        name: "Far But Large",
        address: "C",
        latitude: 13.4,
        longitude: 78.1,
        totalBeds: 500,
        availableBeds: 80,
        icuAvailable: 40,
        ventilatorsAvailable: 20,
        emergencyStatus: true,
        contactNumber: "3",
        registrationApproved: true,
        staffUserId: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: "4",
        name: "Near No Beds",
        address: "D",
        latitude: 12.972,
        longitude: 77.592,
        totalBeds: 100,
        availableBeds: 0,
        icuAvailable: 2,
        ventilatorsAvailable: 1,
        emergencyStatus: true,
        contactNumber: "4",
        registrationApproved: true,
        staffUserId: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    const result = rankEmergencyHospitals(data, 12.9705, 77.5922, 3);
    expect(result).toHaveLength(3);
    expect(result[0].name).toBe("Near Good");
    expect(result[0].distanceKm).toBeTypeOf("number");
    expect(result[2].name).not.toBe("Far But Large");
  });
});
