import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function GET() {
  const cookieStore = await cookies();  
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return Response.json({ user: null });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);
    return Response.json({ user: payload });
  } catch {
    return Response.json({ user: null });
  }
}
