const memoryStore = new Map();

function cleanupMemoryStore() {
  const now = Date.now();

  for (const [key, entry] of memoryStore.entries()) {
    if (entry.resetAt <= now) memoryStore.delete(key);
  }
}

export function rateLimit(options = {}) {
  const limit = Number(options.limit || process.env.RATE_LIMIT_MAX || 60);
  const windowSeconds = Number(options.windowSeconds || process.env.RATE_LIMIT_WINDOW_SECONDS || 60);

  return function rateLimitMiddleware(req, res, next) {
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    const key = `rate:${ip}:${req.method}:${req.path}`;
    const now = Date.now();

    let entry = memoryStore.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowSeconds * 1000 };
    }

    entry.count += 1;
    memoryStore.set(key, entry);

    if (memoryStore.size > 10000) cleanupMemoryStore();

    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    res.setHeader("X-RateLimit-Limit", String(limit));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(limit - entry.count, 0)));
    res.setHeader("X-RateLimit-Reset", String(retryAfter));

    if (entry.count > limit) {
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error: "Too Many Requests",
        message: `Rate limit exceeded. Try again in ${retryAfter} seconds.`
      });
    }

    return next();
  };
}
