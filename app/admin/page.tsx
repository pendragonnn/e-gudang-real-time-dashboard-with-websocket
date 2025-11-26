"use client";

import { socket } from "@/src/socket/client";
import { useEffect, useState, useRef } from "react";

interface OnlineUser {
  id: string;
  email: string;
}

interface ChatMessage {
  userId: string;
  email: string;
  message: string;
  time: number;
}

export default function AdminPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    fetch("/api/me")
      .then((res) => res.json())
      .then((data) => setCurrentUser(data.user))
      .catch((e) => console.error("ME ERROR:", e));
  }, []);

  // Listener socket
  useEffect(() => {
    socket.on("online_users", (list) => setOnlineUsers(list));
    socket.on("chat_message", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);

      // Auto scroll
      setTimeout(() => {
        if (chatRef.current) {
          chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
      }, 100);
    });

    return () => {
      socket.off("online_users");
      socket.off("chat_message");
    };
  }, []);

  async function sendChatMessage() {
    if (!input.trim()) return;

    const res = await fetch("/api/me");
    const data = await res.json();
    if (!data.user) return;

    socket.emit("chat_message", {
      userId: data.user.id,
      email: data.user.email,
      message: input,
    });

    setInput("");
  }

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
      {/* CHAT BOX */}
      <div
        ref={chatRef}
        className="bg-white p-4 rounded shadow h-96 overflow-y-auto space-y-3"
      >
        {messages.map((m, i) => {
          const isMe = m.userId === currentUser?.id;

          return (
            <div
              key={i}
              className={`flex w-full ${
                isMe ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-3 rounded-lg max-w-[70%] ${
                  isMe ? "bg-green-200" : "bg-slate-200"
                }`}
              >
                {!isMe && (
                  <p className="font-semibold text-xs text-slate-600 mb-1">
                    {m.email}
                  </p>
                )}

                <p className="text-sm">{m.message}</p>

                <p className="text-[10px] text-right text-gray-500 mt-1">
                  {new Date(m.time).toLocaleTimeString()}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input chat */}
      <div className="flex gap-2">
        <input
          className="border w-full px-3 py-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis pesan..."
        />
        <button
          onClick={sendChatMessage}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
