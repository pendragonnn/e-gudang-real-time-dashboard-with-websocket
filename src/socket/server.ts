import { Server } from "socket.io";

let io: Server | null = null;

// user mapping
const userSockets = new Map<string, string>(); // socketId → userId
const onlineUsers = new Map<string, { id: string; email: string }>(); // userId → data

export function createWebSocketServer(port: number = 3001) {
  if (io) return io;

  io = new Server({
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("WS CONNECTED:", socket.id);

    socket.on("identify", ({ userId, email }) => {
      // simpan mapping
      userSockets.set(socket.id, userId);
      onlineUsers.set(userId, { id: userId, email });

      // broadcast
      io!.emit("online_users", Array.from(onlineUsers.values()));
    });

    socket.on("disconnect", () => {
      const userId = userSockets.get(socket.id);

      if (userId) {
        onlineUsers.delete(userId);
        userSockets.delete(socket.id);
      }

      io!.emit("online_users", Array.from(onlineUsers.values()));
    });
  });

  io.listen(port);
  console.log("WebSocket running on port:", port);

  return io;
}
