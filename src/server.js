import express from "express";
import cookieParser from "cookie-parser";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";
import movieRoute from "./routes/movieRoute.js";
import authRoute from "./routes/authRoutes.js";
import watchListRoutes from "./routes/watchListRoutes.js";
import { startTokenCleanupJob } from "./utils/cleanupBlacklist.js";

config();
connectDB();
const app = express();

// Start token cleanup job
startTokenCleanupJob();

// Middleware
app.use(express.json());
app.use(cookieParser());

//API Routes
app.use("/auth", authRoute);
app.use("/movie", movieRoute);
app.use("/watchlist", watchListRoutes);

const PORT = process.env.PORT || 5000;

const server =app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.error("unhandled Rejection: ", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", (err) => {
  console.error("uncaught Exception: ", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("SIGTERM", async () => {
  console.log("SIGTERM received");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});
