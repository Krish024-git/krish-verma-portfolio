import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { collections } from "@/lib/constants";
import { connectDB } from "@/lib/db";
import { sanitizePayload } from "@/lib/security";
import { slugify } from "@/lib/utils";
import { ActivityLog, modelMap } from "@/models";

type Params = { params: Promise<{ collection: string }> };

export async function GET(_: Request, { params }: Params) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params;
  if (!isCollection(collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  await connectDB();
  const Model = modelMap[collection];
  const data = await Model.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  return NextResponse.json(data);
}

export async function POST(req: Request, { params }: Params) {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collection } = await params;
  if (!isCollection(collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  await connectDB();
  const payload = sanitizePayload(await req.json());
  if ((collection === "projects" || collection === "blogs") && !payload.slug && payload.title) {
    payload.slug = slugify(payload.title);
  }
  const Model = modelMap[collection];
  const singletonCollections = ["profile", "seoSettings", "themeSettings", "footer"];
  const data = singletonCollections.includes(collection)
    ? await Model.findOneAndUpdate({}, payload, { upsert: true, returnDocument: "after", runValidators: true })
    : await Model.create(payload);
  await ActivityLog.create({ action: "create", collectionName: collection, itemId: String(data._id), meta: { title: payload.title || payload.name || payload.platform } });
  return NextResponse.json(data, { status: 201 });
}

function isCollection(collection: string): collection is keyof typeof modelMap {
  return (collections as readonly string[]).includes(collection);
}
