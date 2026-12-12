// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import fs from "fs";
import { createServer } from "http";
import fileUpload from "express-fileupload";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import cron from "node-cron";

import { connectDB } from "./lib/db.js";
import { initializeSocket } from "./lib/socket.js";

import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import authRoutes from "./routes/auth.route.js";
import songRoutes from "./routes/song.route.js";
import albumRoutes from "./routes/album.route.js";
import statRoutes from "./routes/stat.route.js";

// Resolve relative to this file (src/), not the process's cwd, so the
// server behaves the same no matter where it's launched from.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
const app = express();
const PORT = process.env.PORT || 5000;

// Real Clerk auth needs both keys. Without them, fall back to a "demo
// mode" that treats every request as a fixed signed-in admin user, so the
// app is still browsable locally without a Clerk account.
const isClerkConfigured = Boolean(
  process.env.CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY
);
export const DEMO_USER_ID = "demo-user";

if (!isClerkConfigured) {
  console.warn(
    "⚠️  CLERK_PUBLISHABLE_KEY/CLERK_SECRET_KEY are not set - running in DEMO MODE: " +
      "every request is treated as a signed-in admin, no real authentication is performed. " +
      "Set both env vars for real Clerk auth."
  );
}

// =====================
// 🔹 Global Middleware
// =====================
app.use(
  cors({
    origin: "http://localhost:3000", // фронтенд в dev
    credentials: true,
  })
);
app.use(express.json());

if (isClerkConfigured) {
  app.use(clerkMiddleware()); // Clerk Middleware для всех запросов
} else {
  app.use((req, _res, next) => {
    req.auth = { userId: DEMO_USER_ID };
    next();
  });
}

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: path.join(rootDir, "tmp"),
    createParentPath: true,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  })
);

// Сделать tmp папку доступной через URL
app.use("/uploads", express.static(path.join(rootDir, "tmp")));

// =====================
// 🔹 CRON: чистка временной папки
// =====================
const tempDir = path.join(rootDir, "tmp");
cron.schedule("0 * * * *", () => {
  if (fs.existsSync(tempDir)) {
    fs.readdir(tempDir, (err, files) => {
      if (err) return console.log("Temp dir read error:", err);
      for (const file of files) {
        fs.unlink(path.join(tempDir, file), (err) => {
          if (err) console.log("File deletion error:", err);
        });
      }
    });
  }
});

// =====================
// 🔹 API Routes
// =====================

// Пример: открытые роуты (регистрация, авторизация)
app.use("/api/auth", authRoutes);

// In demo mode there's no real Clerk session to check, so skip Clerk's
// requireAuth() entirely (the fake req.auth set above already satisfies
// the route-level protectRoute/requireAdmin checks).
const requireAuthOrDemo = isClerkConfigured ? requireAuth() : (_req, _res, next) => next();

// Пример: защищаем роуты
app.use("/api/users", requireAuthOrDemo, userRoutes);
app.use("/api/admin", requireAuthOrDemo, adminRoutes);
app.use("/api/songs", requireAuthOrDemo, songRoutes);
app.use("/api/albums", requireAuthOrDemo, albumRoutes);
app.use("/api/stats", requireAuthOrDemo, statRoutes);

// =====================
// 🔹 Frontend
// =====================
const isProd = process.env.NODE_ENV === "production";
const frontendDir = path.join(rootDir, "frontend/dist");

if (isProd || fs.existsSync(frontendDir)) {
  app.use(express.static(frontendDir));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(frontendDir, "index.html"));
  });
}

// =====================
// 🔹 Error handler
// =====================
app.use((err, req, res, next) => {
  res.status(500).json({
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
});

// =====================
// 🔹 Start server
// =====================
const startServer = async () => {
  try {
    await connectDB();

    const httpServer = createServer(app);

    // Инициализация Socket.IO
    initializeSocket(httpServer);

    httpServer.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
  }
};

startServer();
