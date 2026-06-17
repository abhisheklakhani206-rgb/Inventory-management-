const jwt = require("jsonwebtoken");

// ================= GLOBAL AUTHENTICATION SHIELD =================
const protect = (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  // Verify Header structure
  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      token = authHeader.split(" ")[1];

      if (!token) {
        return res.status(401).json({ success: false, message: "Access Denied. Bearer token is missing." });
      }

      if (!process.env.JWT_SECRET) {
        return res.status(500).json({ success: false, message: "Internal server security configuration error." });
      }

      // Decrypt and Verify
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user context to the request thread
      req.user = {
        id: decoded.id,
        role: decoded.role
      };

      return next();

    } catch (error) {
      // Differentiate between generic errors and token expiration for better frontend handling
      const message = error.name === "TokenExpiredError" 
        ? "Session expired. Please log in again." 
        : "Invalid authentication token.";
        
      return res.status(401).json({ success: false, message });
    }
  }

  return res.status(401).json({
    success: false,
    message: "Access Denied. No authorization signature found."
  });
};

// ================= ROLE-BASED ACCESS CONTROL GATEWAY =================
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // 1. Verify that 'protect' middleware has populated the user context
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Authentication context missing. Access denied."
      });
    }

    // 2. Verify Role match
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access Denied. Role [${req.user.role}] lacks clearance for this operation.`
      });
    }

    return next();
  };
};

module.exports = {
  protect,
  authorizeRoles
};