import { writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { hasCloudinaryConfig, uploadToCloudinary } from "@/lib/cloudinary";
import { assertAllowedFile } from "@/lib/security";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received" }, { status: 400 });
  try {
    assertAllowedFile(file);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid file" }, { status: 400 });
  }

  if (hasCloudinaryConfig()) {
    const upload = await uploadToCloudinary(file);
    return NextResponse.json({
      url: upload.url,
      name: file.name,
      size: upload.size,
      type: file.type,
      storage: "cloudinary",
      publicId: upload.publicId,
      resourceType: upload.resourceType,
      format: upload.format
    });
  }

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Cloudinary is required for production uploads." }, { status: 500 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
  const uploadPath = path.join(process.cwd(), "public", "uploads", safeName);
  await writeFile(uploadPath, bytes);

  return NextResponse.json({ url: `/uploads/${safeName}`, name: file.name, size: file.size, type: file.type, storage: "local" });
}
