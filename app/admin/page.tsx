"use client";

import { useEffect, useState } from "react";
import { socket } from "../../src/socket/client";

export default function AdminPage() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    socket.on("user_login", (data) => {
      setLogs((prev) => [...prev, `LOGIN: ${data.email}`]);
    });

    socket.on("user_logout", () => {
      setLogs((prev) => [...prev, `LOGOUT terjadi`]);
    });

    return () => {
      socket.off("user_login");
      socket.off("user_logout");
    };
  }, []);

  return (
    <div className="p-6">
      <h1 className="font-bold text-xl mb-4">Admin Dashboard (Realtime)</h1>

      <div className="bg-slate-100 p-4 rounded">
        <h2 className="font-semibold mb-2">Activity Logs</h2>

        {logs.map((log, i) => (
          <div key={i} className="text-sm text-slate-700">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
