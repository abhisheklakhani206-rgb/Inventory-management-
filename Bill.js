const jwt = require("jsonwebtoken");

// ================= GLOBAL AUTHENTICATION SHIELD =================
const protect = (req, res, next) => {
  let token;

  // Optimized Check: Standardized authorization header lookup
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      token = authHeader.split(" ")[1];

      if (!token) {
        return res.status(401).json({
          success: false,
          message: "Access Denied. Bearer token is missing."
        });
      }

      if (!process.env.JWT_SECRET) {
        console.error("CRITICAL: JWT_SECRET environment variable is missing.");
        return res.status(500).json({
          success: false,
          message: "Internal security configuration failure."
        });
      }

      // ================= CRYPTOGRAPHIC DECRYPTION VERIFICATION =================
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Append verified token payload states to the request object
      req.user = {
        id: decoded.id,
        role: decoded.role
      };

      return next();

    } catch (error) {
      console.error("JWT Token Error:", error.message);
      return res.status(401).json({
        success: false,
        message: "Your session has expired or is invalid. Please sign in again."
      });
    }
  }

  // ================= FALLBACK GATEWAY REJECTION =================
  return res.status(401).json({
    success: false,
    message: "Access Denied. No authorization signature found."
  });
};

// ================= ROLE-BASED ACCESS CONTROL GATEWAY =================
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // SECURITY GUARD: Ensure protect middleware ran first
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Authentication context missing. Please log in."
      });
    }

    // ================= SPECIFIC ALLOWANCE CHECK =================
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access Denied. Tier [${req.user.role}] is not authorized.`
      });
    }

    return next();
  };
};

module.exports = {
  protect,
  authorizeRoles
};