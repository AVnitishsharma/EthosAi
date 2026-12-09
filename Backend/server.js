import connectDB from "./src/config/db.js";
import app from "./src/app.js";
import http from "http"
import { initSoket } from "./src/sockets/server.soket.js";

const PORT = process.env.PORT || 8000;

const httpServer = http.createServer(app)

initSoket(httpServer)

connectDB(); // Connect to the database

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
