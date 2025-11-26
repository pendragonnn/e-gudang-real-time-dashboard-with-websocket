import { io } from "socket.io-client";

export const socket = io("http://localhost:3001", {
  transports: ["websocket"],
});

async function loadUser() {
  const res = await fetch("/api/me");
  const data = await res.json();

  if (data.user) {
    socket.emit("identify", {
      userId: data.user.id,
      email: data.user.email,
    });
  }
}

socket.on("connect", () => {
  loadUser();
});
