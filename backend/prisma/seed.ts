import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("Admin@123", 10);
  const hospitalPassword = await bcrypt.hash("Hospital@123", 10);
  const patientPassword = await bcrypt.hash("Patient@123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@jeevannetra.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@jeevannetra.com",
      password: adminPassword,
      role: Role.ADMIN,
      phone: "9999999999"
    }
  });

  const hospitalAdmin = await prisma.user.upsert({
    where: { email: "hospital@citycare.com" },
    update: {},
    create: {
      name: "CityCare Hospital",
      email: "hospital@citycare.com",
      password: hospitalPassword,
      role: Role.HOSPITAL,
      phone: "8888888888"
    }
  });

  const patient = await prisma.user.upsert({
    where: { email: "patient@demo.com" },
    update: {},
    create: {
      name: "Demo Patient",
      email: "patient@demo.com",
      password: patientPassword,
      role: Role.PATIENT,
      phone: "7777777777"
    }
  });

  const hospital = await prisma.hospital.upsert({
    where: { name: "CityCare General Hospital" },
    update: {},
    create: {
      name: "CityCare General Hospital",
      address: "MG Road, Bengaluru",
      latitude: 12.9756,
      longitude: 77.605,
      contactNumber: "080-40000001",
      emergencyOpen: true,
      totalBeds: 220,
      availableBeds: 42,
      icuAvailable: 10,
      emergencyBeds: 12,
      otAvailable: 4,
      hospitalAdminUserId: hospitalAdmin.id
    }
  });


  const department = await prisma.department.upsert({
    where: { hospitalId_name: { hospitalId: hospital.id, name: "Emergency" } },
    update: {},
    create: {
      name: "Emergency",
      hospitalId: hospital.id
    }
  });

  await prisma.doctor.create({
    data: {
      name: "Dr. Rao",
      specialization: "Emergency Medicine",
      qualification: "MBBS, MD",
      experience: 8,
      availableDays: "Mon,Tue,Wed,Thu,Fri",
      timeSlots: "09:00-12:00,14:00-17:00",
      isAvailable: true,
      hospitalId: hospital.id,
      departmentId: department.id
    }
  });

  await prisma.ambulance.upsert({
    where: { hospitalId_vehicleNo: { hospitalId: hospital.id, vehicleNo: "KA-01-ER-001" } },
    update: {
      driverName: "Ramesh",
      driverPhone: "9000000001",
      status: "AVAILABLE"
    },
    create: {
      vehicleNo: "KA-01-ER-001",
      driverName: "Ramesh",
      driverPhone: "9000000001",
      status: "AVAILABLE",
      hospitalId: hospital.id
    }
  });

  await prisma.systemLog.create({
    data: {
      level: "INFO",
      message: "Seed completed",
      metadata: { adminId: admin.id, patientId: patient.id }
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
