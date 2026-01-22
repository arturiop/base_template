import path from "path";

import compression from "compression";
import express, { type Express, type Request } from "express";
import helmet from "helmet";
import { pino } from "pino";

import { echoRouter } from "@/api/echo";
import { healthCheckRouter } from "@/api/healthCheck/healthCheckRouter";
import corsCheck from "@/core/middleware/corsCheck";
import errorHandler from "@/core/middleware/errorHandler";
import rateLimiter from "@/core/middleware/rateLimiter";
import requestLogger from "@/core/middleware/requestLogger";
import { env } from "@/core/utils/envConfig";
import { openAPIRouter } from "@/_docs/openAPIRouter";

const pinoConfig = env.isProduction
    ? { level: process.env.LOG_LEVEL || "info" }
    : {
          transport: {
              target: "pino-pretty",
              options: {
                  colorize: true,
                  translateTime: "HH:MM:ss",
                  ignore: "pid,hostname", // optional: cleaner logs
              },
          },
      };

const logger = pino(pinoConfig);


const app: Express = express();

app.set("trust proxy", true);

// Middlewares
app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true })); // instead of body parser
app.use(compression());
app.use(express.static("public"));
app.use(helmet());
app.use(rateLimiter);

app.use(corsCheck);

// Request logging
app.use(requestLogger);

// Routes
app.use("/health-check", healthCheckRouter);
app.use("/events", echoRouter);
app.use("/files", express.static("public", { index: false, maxAge: "1d", immutable: true, fallthrough: false }));

// Documentation
app.use("/api-doc", openAPIRouter);

// private
// app.use("/api/*", Route);

app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "../public", "404.html"));
});

// Error handlers
app.use(errorHandler());

export { app, logger };
