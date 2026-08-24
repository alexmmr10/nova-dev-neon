const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_MS = 60_000;
const MAX_TRACKED_CLIENTS = 10_000;

interface Bucket {
  count: number;
  expiresAt: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

const globalForRateLimit = globalThis as typeof globalThis & {
  __rateLimitBuckets?: Map<string, Bucket>;
};

const buckets: Map<string, Bucket> =
  globalForRateLimit.__rateLimitBuckets ??= new Map<string, Bucket>();

function pruneExpired(now: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.expiresAt <= now) {
      buckets.delete(key);
    }
  }
}

export function rateLimit(
  identifier: string,
  limit: number = DEFAULT_LIMIT,
  windowMs: number = DEFAULT_WINDOW_MS,
): RateLimitResult {
  const now = Date.now();

  if (buckets.size >= MAX_TRACKED_CLIENTS) {
    pruneExpired(now);
  }

  const bucket = buckets.get(identifier);

  if (!bucket || bucket.expiresAt <= now) {
    const expiresAt = now + windowMs;
    buckets.set(identifier, { count: 1, expiresAt });
    return { success: true, limit, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  const success = bucket.count <= limit;

  return {
    success,
    limit,
    remaining: Math.max(0, limit - bucket.count),
    retryAfterSeconds: Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000)),
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  return ip || request.headers.get("x-real-ip") || "unknown";
}
