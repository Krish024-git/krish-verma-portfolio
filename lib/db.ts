import mongoose from "mongoose";

type Cached = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: Cached | undefined;
}

const cached = global.mongooseCache || { conn: null, promise: null };
global.mongooseCache = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("Missing MONGODB_URI. Add it to .env.local.");
  }

  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new Error('Invalid MONGODB_URI. It must start with "mongodb://" or "mongodb+srv://".');
  }

  cached.promise =
    cached.promise ||
    mongoose.connect(uri, {
      dbName: uri.split("/").pop()?.split("?")[0] || "krish-portfolio"
    });

  cached.conn = await cached.promise;
  return cached.conn;
}
