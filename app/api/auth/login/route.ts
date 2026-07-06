import { NextResponse } from "next/server";
import { adminCookieName, hashPassword, signAdminToken, verifyPassword } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isRateLimited, sanitizePayload } from "@/lib/security";
import { User } from "@/models";

export async function POST(req: Request) {
  try {
    const { email, password } = sanitizePayload(await req.json()) as { email?: string; password?: string };
    const clientKey = `${req.headers.get("x-forwarded-for") || "local"}:${email || "unknown"}`;

    if (isRateLimited(clientKey)) {
      return NextResponse.json({ error: "Too many login attempts. Try again later." }, { status: 429 });
    }

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const envEmail = process.env.ADMIN_EMAIL;
    const envPassword = process.env.ADMIN_PASSWORD;

    if (email === envEmail && password === envPassword) {
      let userId = "env-admin";

      try {
        await connectDB();
        const user = await User.findOneAndUpdate(
          { email },
          {
            name: "Krish Verma",
            email,
            password: await hashPassword(password),
            role: "admin"
          },
          { upsert: true, returnDocument: "after" }
        );
        userId = String(user._id);
      } catch {
        if (process.env.NODE_ENV === "production") {
          throw new Error("MongoDB is required for production admin login.");
        }
      }

      return createLoginResponse({ userId, email, name: "Krish Verma" });
    }

    await connectDB();
    const user = await User.findOne({ email });

    if (!user || !(await verifyPassword(password, user.password))) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    return createLoginResponse({ userId: String(user._id), email: user.email, name: user.name });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Login failed" }, { status: 500 });
  }
}

function createLoginResponse({ userId, email, name }: { userId: string; email: string; name: string }) {
  const token = signAdminToken({ userId, email, role: "admin" });
  const res = NextResponse.json({ ok: true, user: { email, name } });
  res.cookies.set(adminCookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  return res;
}
