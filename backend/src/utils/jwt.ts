import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";
import { env } from "../config/env.js";

type Payload = {
  id: string;
  email: string;
  role: Role;
};

export const signToken = (payload: Payload): string => {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
};

export const verifyToken = (token: string): Payload => {
  return jwt.verify(token, env.jwtSecret) as Payload;
};
