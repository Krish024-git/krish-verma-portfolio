const dangerousKeys = new Set(["__proto__", "constructor", "prototype"]);

export function sanitizePayload<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizePayload(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => !dangerousKeys.has(key) && !key.startsWith("$"))
        .map(([key, child]) => [key, sanitizePayload(child)])
    ) as T;
  }

  if (typeof value === "string") {
    return value.trim().replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "") as T;
  }

  return value;
}

export function assertAllowedFile(file: File) {
  const maxSize = 25 * 1024 * 1024;
  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "video/mp4",
    "video/webm",
    "video/quicktime"
  ];

  if (file.size > maxSize) {
    throw new Error("File is too large. Maximum upload size is 25 MB.");
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Unsupported file type.");
  }
}

type Attempt = { count: number; resetAt: number };

const attempts = new Map<string, Attempt>();

export function isRateLimited(key: string, limit = 8, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const current = attempts.get(key);

  if (!current || current.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  current.count += 1;
  return current.count > limit;
}
