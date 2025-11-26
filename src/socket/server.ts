import { Server } from "socket.io";

let io: Server | null = null;

const userSockets = new Map<string, string>(); // socketId → userId

export function createWebSocketServer(port: number = 3001) {
  if (io) return io;

  io = new Server({
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("WS CONNECTED:", socket.id);

    socket.on("identify", ({ userId }) => {
      userSockets.set(socket.id, userId);
      console.log("USER CONNECTED:", userId, "socket:", socket.id);
    });

    socket.on("disconnect", (reason) => {
      const userId = userSockets.get(socket.id);

      console.log(
        "WS DISCONNECTED:",
        socket.id,
        "userId:",
        userId,
        "reason:",
        reason
      );

      userSockets.delete(socket.id);
    });
  });

  io.listen(port);
  console.log("WebSocket running on port:", port);

  return io;
}
