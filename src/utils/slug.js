import crypto from "crypto";

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateCode(length = 7) {
  let code = "";

  for (let i = 0; i < length; i += 1) {
    const index = crypto.randomInt(0, ALPHABET.length);
    code += ALPHABET[index];
  }

  return code;
}

export function getBaseUrl(req) {
  if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.replace(/\/$/, "");

  const protocol = req.protocol || "http";
  const host = req.get("host");
  return `${protocol}://${host}`;
}

export function getClientIp(req) {
  const forwarded = req.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();

  return req.ip || req.socket?.remoteAddress || null;
}
