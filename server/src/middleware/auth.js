const { verifyToken } = require("../utils/jwt");
const User = require("../models/User");

function requireAuth(roles = []) {
  return async (req, res, next) => {
    try {
      const header = req.headers.authorization || "";
      const token = header.startsWith("Bearer ") ? header.slice(7) : null;
      if (!token) return res.status(401).json({ message: "Unauthorized: missing token" });

      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return res.status(401).json({ message: "Unauthorized: user not found" });

      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Forbidden: insufficient role" });
      }

      req.user = user;
      next();
    } catch (e) {
      return res.status(401).json({ message: "Unauthorized: invalid token" });
    }
  };
}

module.exports = { requireAuth };
