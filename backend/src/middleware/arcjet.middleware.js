// src/middleware/arcjet.middleware.js
import { aj } from "../config/arcjet.js";

// Arcjet middleware for rate limiting, bot protection, and security
export const arcjetMiddleware = async (req, res, next) => {
  try {
    // each incoming request consumes 1 token
    const decision = await aj.protect(req, { requested: 1 });

    // if Arcjet denies the request
    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return res.status(429).json({
          error: "Too Many Requests",
          message: "Rate limit exceeded. Please try again later.",
        });
      }
      if (decision.reason.isBot()) {
        return res.status(403).json({
          error: "Bot access denied",
          message: "Automated requests are not allowed.",
        });
      }
      return res.status(403).json({
        error: "Forbidden",
        message: "Access denied by security policy.",
      });
    }

    // detect spoofed bots even if not outright denied
    const spoofed = decision.results.some(
      (result) => result.reason.isBot() && result.reason.isSpoofed()
    );
    if (spoofed) {
      return res.status(403).json({
        error: "Spoofed bot detected",
        message: "Malicious bot activity detected.",
      });
    }

    // all clear, move on
    next();
  } catch (error) {
    console.error("Arcjet middleware error:", error);
    // fail open on Arcjet errors
    next();
  }
};
