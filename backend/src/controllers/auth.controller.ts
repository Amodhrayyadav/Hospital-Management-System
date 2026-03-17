import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Role } from "@prisma/client";
import { prisma } from "../config/prisma.js";
import { signToken } from "../utils/jwt.js";

export const register = async (req: Request, res: Response) => {
  const { name, email, password, phone, role } = req.body as {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: Role;
  };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(StatusCodes.CONFLICT).json({ message: "Email already in use" });
  }

  if (role === Role.ADMIN) {
    return res.status(StatusCodes.FORBIDDEN).json({ message: "Cannot self-register as admin" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      phone,
      role
    }
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  return res.status(StatusCodes.CREATED).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid credentials" });
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });

  return res.status(StatusCodes.OK).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
};

export const me = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      phone: true,
      hospital: true,
      hospitalAdminFor: true
    }
  });

  if (!user) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: "User not found" });
  }

  return res.status(StatusCodes.OK).json(user);
};
