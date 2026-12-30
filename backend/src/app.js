import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import userRoutes from './routes/userRoutes.js'
import incidentRoutes from './routes/incidentRoutes.js'
import teamsRoutes from './routes/teamRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import authenticate from "./middleware/auth.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());

// Railway's public edge proxy is the single trusted hop before this service.
// This lets Express use the original client IP for rate-limit keys.
app.set("trust proxy", 1);

const rateLimitResponse = {
  message: "Too many requests. Please try again later.",
};

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: rateLimitResponse,
});

const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: rateLimitResponse,
});

export const resetRateLimitersForTests = async () => {
  const localClientKeys = ["::ffff:127.0.0.1", "127.0.0.1", "::1"];

  await Promise.all(localClientKeys.flatMap((key) => [
    authRateLimiter.resetKey(key),
    apiRateLimiter.resetKey(key),
  ]));
};

app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = (process.env.FRONTEND_ORIGIN ?? "")
      .split(",")
      .map((allowedOrigin) => allowedOrigin.trim())
      .filter(Boolean);

    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("CORS origin not allowed"));
  },
}));
app.use(express.json({ limit: "1mb" }));

app.use('/api/users', authRateLimiter, userRoutes);
app.use('/api/incidents', apiRateLimiter, authenticate, incidentRoutes);
app.use('/api/teams', apiRateLimiter, authenticate, teamsRoutes);
app.use('/api/dashboard', apiRateLimiter, authenticate, dashboardRoutes);

app.use((err, req, res, next) => {
  if (err?.message === "CORS origin not allowed") {
    return res.status(403).json({ message: "Origin not allowed" });
  }

  console.error("Unhandled request error:", err);
  return res.status(500).json({ message: "Internal server error" });
});

export default app;
