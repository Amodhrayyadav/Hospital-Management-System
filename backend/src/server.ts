import http from "http";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { initSocket } from "./services/socket.service.js";

const server = http.createServer(app);
initSocket(server);

server.listen(env.port, () => {
  console.log(`JeevanNetra backend running on http://localhost:${env.port}`);
});
