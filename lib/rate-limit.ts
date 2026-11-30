/**
 * Basic fixed-window rate limit kept in memory per server instance. Enough to blunt scripted floods;
 * swap for a shared store (e.g. Upstash) if abuse becomes a problem.
 */
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, { count: number; resetAt: number }>();

/** True once `key` has made more than `max` requests in the current 10-minute window. */
export function rateLimited(key: string, max = 5, now = Date.now()): boolean {
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    }
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}
