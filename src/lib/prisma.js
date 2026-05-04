import { PrismaClient } from "@prisma/client";

const log = process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"];

export const prisma = globalThis.__prisma || new PrismaClient({ log });

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}
