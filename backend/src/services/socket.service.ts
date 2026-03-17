import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { env } from "../config/env.js";

let io: Server | null = null;

export const initSocket = (server: HttpServer): Server => {
  io = new Server(server, {
    cors: {
      origin: env.frontendOrigin,
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    socket.on("join:staff", (hospitalId: string) => {
      socket.join(`hospital:${hospitalId}`);
    });

    socket.on("join:user", (userId: string) => {
      socket.join(`user:${userId}`);
    });

    socket.on("join:superadmin", () => {
      socket.join("superadmin");
    });
  });

  return io;
};

export const getSocket = (): Server | null => io;
