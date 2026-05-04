import express from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { generateCode, getBaseUrl } from "../utils/slug.js";

const router = express.Router();
const CODE_REGEX = /^[A-Za-z0-9_-]{3,32}$/;

const createLinkSchema = z.object({
  url: z.string().url().max(2048),
  customCode: z.string().regex(CODE_REGEX, "Use 3-32 letters, numbers, underscore, or dash").optional()
});

function requireAdminKey(req, res, next) {
  const adminKey = process.env.ADMIN_API_KEY;

  if (!adminKey) return next();

  const providedKey = req.get("x-api-key");
  if (providedKey !== adminKey) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Missing or invalid x-api-key header"
    });
  }

  return next();
}

async function generateAvailableCode() {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = generateCode(7);
    const existing = await prisma.link.findUnique({ where: { code } });
    if (!existing) return code;
  }

  const error = new Error("Failed to generate a unique short code");
  error.status = 500;
  throw error;
}

router.post("/", async (req, res, next) => {
  try {
    const payload = createLinkSchema.parse(req.body);
    const code = payload.customCode || (await generateAvailableCode());

    const link = await prisma.link.create({
      data: {
        code,
        url: payload.url
      }
    });

    return res.status(201).json({
      id: link.id,
      code: link.code,
      url: link.url,
      shortUrl: `${getBaseUrl(req)}/${link.code}`,
      clicks: link.clicks,
      createdAt: link.createdAt
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        error: "Code Already Exists",
        message: "The customCode is already used. Choose another one."
      });
    }

    return next(error);
  }
});

router.get("/:code", requireAdminKey, async (req, res, next) => {
  try {
    const { code } = req.params;

    if (!CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "Invalid Code", message: "Invalid short code format" });
    }

    const link = await prisma.link.findUnique({ where: { code } });

    if (!link) {
      return res.status(404).json({ error: "Not Found", message: "Short link not found" });
    }

    const recentVisits = await prisma.visit.findMany({
      where: { linkId: link.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        ip: true,
        referrer: true,
        userAgent: true,
        createdAt: true
      }
    });

    return res.json({
      id: link.id,
      code: link.code,
      url: link.url,
      shortUrl: `${getBaseUrl(req)}/${link.code}`,
      clicks: link.clicks,
      createdAt: link.createdAt,
      updatedAt: link.updatedAt,
      recentVisits
    });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:code", requireAdminKey, async (req, res, next) => {
  try {
    const { code } = req.params;

    if (!CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "Invalid Code", message: "Invalid short code format" });
    }

    await prisma.link.delete({ where: { code } });

    return res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Not Found", message: "Short link not found" });
    }

    return next(error);
  }
});

export default router;
