import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ message: "Logout sukses" });

  // Hapus cookie token
  res.cookies.set({
    name: "token",
    value: "",
    maxAge: 0,
    path: "/",
  });

  return res;
}
