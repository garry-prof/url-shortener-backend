import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import linksRouter from "./routes/links.js";
import redirectRouter from "./routes/redirect.js";
import docsRouter from "./routes/docs.js";
import { notFound, errorHandler } from "./middleware/error.js";
import { rateLimit } from "./middleware/rateLimit.js";

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "16kb" }));
app.use(rateLimit());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "local-url-shortener-api",
    environment: process.env.NODE_ENV || "development"
  });
});

app.use("/docs", docsRouter);
app.use("/api/links", linksRouter);
app.use("/", redirectRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
