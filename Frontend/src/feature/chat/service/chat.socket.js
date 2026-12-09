
import { io } from "socket.io-client";

export const initlizeSocketConnection = () => {
  const socket = io("http://localhost:3000", {
    withCredentials: true,
  });

  socket.on("connect", () => {
    console.log("Connected to Socket.IO server:", socket.id);
  });

  socket.on("connect_error", (error) => {
    console.log("Socket connection error:", error.message);
  });

  return socket;
};
