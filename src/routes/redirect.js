import express from "express";
import { prisma } from "../lib/prisma.js";
import { getClientIp } from "../utils/slug.js";

const router = express.Router();
const CODE_REGEX = /^[A-Za-z0-9_-]{3,32}$/;

router.get("/:code", async (req, res, next) => {
  try {
    const { code } = req.params;

    if (!CODE_REGEX.test(code)) {
      return next();
    }

    const link = await prisma.link.findUnique({
      where: { code },
      select: { id: true, url: true }
    });

    if (!link) {
      return res.status(404).json({ error: "Not Found", message: "Short link not found" });
    }

    await prisma.$transaction([
      prisma.link.update({
        where: { id: link.id },
        data: { clicks: { increment: 1 } }
      }),
      prisma.visit.create({
        data: {
          linkId: link.id,
          ip: getClientIp(req),
          userAgent: req.get("user-agent"),
          referrer: req.get("referer") || req.get("referrer")
        }
      })
    ]);

    return res.redirect(302, link.url);
  } catch (error) {
    return next(error);
  }
});

export default router;
