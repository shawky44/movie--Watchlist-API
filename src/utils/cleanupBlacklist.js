import { prisma } from "../config/db.js";

/**
 * Clean up expired tokens from the blacklist
 * Call this periodically (e.g., every hour) or on server startup
 */
export const cleanupExpiredTokens = async () => {
  try {
    const result = await prisma.tokenBlacklist.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(), // Delete tokens that expired before now
        },
      },
    });

    if (result.count > 0) {
      console.log(`Cleaned up ${result.count} expired tokens from blacklist`);
    }
  } catch (error) {
    console.error("Error cleaning up expired tokens:", error);
  }
};

/**
 * Start automatic cleanup of expired tokens
 * Runs every hour
 */
export const startTokenCleanupJob = () => {
  setInterval(
    () => {
      cleanupExpiredTokens();
    },
    60 * 60 * 1000,
  ); // Run every hour

  // Run once on startup
  cleanupExpiredTokens();

  console.log("Token cleanup job started");
};
