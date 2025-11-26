"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;

    setError(""); // reset error

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Login gagal");
      return;
    }

    router.replace("/admin", { scroll: false });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-white rounded-xl shadow-md w-full max-w-sm space-y-4"
      >
        <h1 className="text-xl font-bold text-center mb-2">Login E-Gudang</h1>

        {error && (
          <p className="text-red-600 text-sm text-center bg-red-100 p-2 rounded">
            {error}
          </p>
        )}

        <div className="space-y-1">
          <label className="text-sm font-semibold">Email</label>
          <input
            name="email"
            type="email"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-semibold">Password</label>
          <input
            name="password"
            type="password"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <p className="text-center text-sm">
          Belum punya akun?{" "}
          <a href="/register" className="text-blue-600">
            Register
          </a>
        </p>

        <button
          type="submit"
          className="w-full bg-slate-800 text-white py-2 rounded font-semibold hover:bg-slate-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
