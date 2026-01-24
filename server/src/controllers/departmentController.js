const Department = require("../models/Department");

exports.listDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    res.json(departments);
  } catch (e) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.createDepartment = async (req, res) => {
  const { name, code, types } = req.body;

  if (!name?.trim() || !code?.trim()) {
    return res.status(400).json({ message: "name and code are required" });
  }

  const formattedTypes = Array.isArray(types)
    ? types.filter(t => t?.name?.trim()).map(t => ({ name: t.name.trim() }))
    : [];

  try {
    const dep = await Department.create({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      types: formattedTypes,
    });

    res.status(201).json(dep);
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({ message: "Department already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
};
