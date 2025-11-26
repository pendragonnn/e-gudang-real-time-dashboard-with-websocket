"use client";

import { socket } from "@/src/socket/client";

export default function AdminPage() {
  async function handleLogout() {
    socket.disconnect();    // putuskan websocket
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Dashboard Admin</h1>

      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
