import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ message: "Logout sukses" });

  res.headers.set(
    "Set-Cookie",
    "token=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax;"
  );

  // Broadcast logout event
  global.io?.emit("user_logout", { message: "User logged out" });

  return res;
}
