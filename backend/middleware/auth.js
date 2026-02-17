const jwt = require("jsonwebtoken");

/**
 * JWT Verification Middleware
 *
 * This middleware:
 * 1. Reads token from Authorization header
 * 2. Verifies the token using JWT_SECRET
 * 3. Extracts siteCode and adminId from token payload
 * 4. Attaches them to the request object
 *
 * Usage:
 * router.get("/protected", verifyToken, (req, res) => {
 *   // req.siteCode is available here
 *   // req.adminId is available here
 * });
 */

const verifyToken = (req, res, next) => {
  try {
    // Read token from Authorization header
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No token provided",
        error: "Authorization header missing or invalid format",
      });
    }

    // Extract token from "Bearer <token>" format
    const token = authHeader.split(" ")[1];

    // Verify token using JWT_SECRET
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your-secret-key",
    );

    // Attach siteCode and adminId to request object
    req.siteCode = decoded.siteCode;
    req.adminId = decoded.adminId;

    // Continue to next middleware/route handler
    next();
  } catch (error) {
    // Handle different JWT errors
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        error: "Token is malformed or invalid",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        error: "Token has expired, please login again",
      });
    }

    // Generic error
    return res.status(401).json({
      message: "Authentication failed",
      error: error.message,
    });
  }
};

module.exports = verifyToken;
