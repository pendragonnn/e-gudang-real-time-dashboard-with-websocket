import { Server } from "socket.io";

let io: Server | null = null;

export function createWebSocketServer(port: number = 3001) {
  if (io) return io;

  io = new Server({
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("WS CONNECTED:", socket.id);
  });

  io.listen(port);
  console.log("WebSocket running on port:", port);

  return io;
}

export function getIO() {
  if (!io) throw new Error("WebSocket server not initialized");
  return io;
}
