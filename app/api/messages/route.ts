import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Message } from "@/models";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(2),
  message: z.string().min(10)
});

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());
    await connectDB();
    await Message.create(body);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
  }
}
