import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { collections } from "@/lib/constants";
import { connectDB } from "@/lib/db";
import { sanitizePayload } from "@/lib/security";
import { slugify } from "@/lib/utils";
import { ActivityLog, modelMap } from "@/models";

type Params = { params: Promise<{ collection: string; id: string }> };

export async function PUT(req: Request, { params }: Params) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection, id } = await params;
  if (!isCollection(collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  await connectDB();
  const payload = sanitizePayload(await req.json());
  if ((collection === "projects" || collection === "blogs") && !payload.slug && payload.title) {
    payload.slug = slugify(payload.title);
  }
  const Model = modelMap[collection];
  const data = await Model.findByIdAndUpdate(id, payload, { returnDocument: "after", runValidators: true });
  await ActivityLog.create({ action: "update", collectionName: collection, itemId: id, meta: { title: payload.title || payload.name || payload.platform } });
  return NextResponse.json(data);
}

export async function DELETE(_: Request, { params }: Params) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection, id } = await params;
  if (!isCollection(collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  await connectDB();
  const Model = modelMap[collection];
  await Model.findByIdAndDelete(id);
  await ActivityLog.create({ action: "delete", collectionName: collection, itemId: id });
  return NextResponse.json({ ok: true });
}

function isCollection(collection: string): collection is keyof typeof modelMap {
  return (collections as readonly string[]).includes(collection);
}
