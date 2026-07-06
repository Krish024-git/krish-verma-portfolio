import { NextResponse } from "next/server";
import { getSocials } from "@/lib/data";
export async function GET() { return NextResponse.json(await getSocials()); }
