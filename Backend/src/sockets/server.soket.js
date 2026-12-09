import { Server } from 'socket.io';

let io;

export function initSoket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    }
  })

  console.log("soket io server is runing")

  io.on("connection", (soket) => {
    console.log("A user connected :" , soket.id);

  })
}

export function getIO() {
  if (!io) {
    throw new Error("soket.io not initlize")
  }

  return io;
}