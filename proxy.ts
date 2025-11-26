import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req: NextRequest) {
  const url = new URL(req.url);
  const path = url.pathname;

  // Lindungi halaman /admin dan semua anaknya
  if (path === "/admin" || path.startsWith("/admin/")) {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/login", url.origin));
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET!);
      return NextResponse.next();
    } catch {
      const res = NextResponse.redirect(new URL("/login", url.origin));
      res.cookies.set("token", "", { maxAge: 0 });
      return res;
    }
  }

  return NextResponse.next();
}
