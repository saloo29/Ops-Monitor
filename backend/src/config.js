import { z } from "zod";

const postgresUrl = z.string().trim().min(1).refine((value) => {
  try {
    const url = new URL(value);
    return (url.protocol === "postgres:" || url.protocol === "postgresql:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}, "must be a valid PostgreSQL URL");

const frontendOrigins = z.string().trim().min(1).refine((value) => {
  const origins = value.split(",").map((origin) => origin.trim()).filter(Boolean);

  return origins.length > 0 && origins.every((origin) => {
    try {
      const url = new URL(origin);
      return (
        (url.protocol === "http:" || url.protocol === "https:") &&
        url.pathname === "/" &&
        !url.search &&
        !url.hash &&
        !url.username &&
        !url.password
      );
    } catch {
      return false;
    }
  });
}, "must contain one or more valid frontend origins separated by commas");

const configSchema = z.object({
  DATABASE_URL: postgresUrl,
  DATABASE_URL_TEST: postgresUrl.optional(),
  JWT_SECRET: z.string().min(32, "must be at least 32 characters"),
  FRONTEND_ORIGIN: frontendOrigins,
  PORT: z.coerce.number().int().positive().max(65535).default(3000),
  NODE_ENV: z.string().optional(),
});

export const getConfig = (environment = process.env) => {
  const result = configSchema.safeParse(environment);
  const issues = result.success ? [] : result.error.issues;

  if (!result.success) {
    const details = issues
      .map((issue) => `${issue.path.join(".") || "configuration"}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid backend configuration: ${details}`);
  }

  if (result.data.NODE_ENV === "test" && !result.data.DATABASE_URL_TEST) {
    throw new Error("Invalid backend configuration: DATABASE_URL_TEST is required in test environment");
  }

  return {
    databaseUrl: result.data.DATABASE_URL,
    databaseTestUrl: result.data.DATABASE_URL_TEST,
    jwtSecret: result.data.JWT_SECRET,
    frontendOrigin: result.data.FRONTEND_ORIGIN,
    port: result.data.PORT,
    nodeEnv: result.data.NODE_ENV,
  };
};
