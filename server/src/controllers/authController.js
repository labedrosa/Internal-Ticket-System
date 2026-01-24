const User = require("../models/User");
const { signToken } = require("../utils/jwt");
const { logAudit } = require("../utils/auditLog");

exports.register = async (req, res) => {
  const { fullName, email, password, role } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const user = await User.create({ fullName, email, password, role });
  res.status(201).json({ id: user._id, email: user.email, role: user.role });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user._id, role: user.role });

  // ✅ Audit Log for successful login
await logAudit({
  action: "LOGIN",
  resourceType: "Auth",
  user: user._id,
  req,
});

  res.json({
    token,
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
  });
};

// JWT logout = frontend deletes token
exports.logout = async (req, res) => {
  res.json({ message: "Logged out (delete token on client)" });
};
