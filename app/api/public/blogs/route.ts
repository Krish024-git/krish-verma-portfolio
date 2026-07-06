import { NextResponse } from "next/server";
import { getBlogs } from "@/lib/data";
export async function GET() { return NextResponse.json(await getBlogs()); }
