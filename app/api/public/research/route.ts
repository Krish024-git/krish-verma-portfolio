import { NextResponse } from "next/server";
import { getResearch } from "@/lib/data";
export async function GET() { return NextResponse.json(await getResearch()); }
