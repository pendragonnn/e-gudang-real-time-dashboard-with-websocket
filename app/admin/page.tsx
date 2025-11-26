"use client";

import { socket } from "@/src/socket/client";
import { useEffect, useState } from "react";

interface OnlineUser {
  id: string;
  email: string;
}

export default function AdminPage() {
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);

  useEffect(() => {
    const handler = (list: OnlineUser[]) => {
      setOnlineUsers(list);
    };

    socket.on("online_users", handler);

    return () => {
      socket.off("online_users", handler);
    };
  }, []);

  console.log("Online Users:", onlineUsers);

  async function handleLogout() {
    socket.disconnect();
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Dashboard Admin</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-3">
        <h2 className="font-semibold mb-1">User Online</h2>

        <p className="text-3xl font-bold text-green-600">
          {onlineUsers.length}
        </p>

        <ul className="space-y-1">
          {onlineUsers.map((user) => (
            <li
              key={user.id}
              className="text-sm text-black bg-slate-100 px-3 py-2 rounded"
            >
              {user.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
