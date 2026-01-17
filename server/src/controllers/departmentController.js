const Department = require("../models/Department");

exports.createDepartment = async (req, res) => {
  const { name, code } = req.body;
  const dep = await Department.create({ name, code });
  res.status(201).json(dep);
};

exports.listDepartments = async (req, res) => {
  const deps = await Department.find().sort({ name: 1 });
  res.json(deps);
};
