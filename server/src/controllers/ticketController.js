const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");
const Department = require("../models/Department");
const Comment = require("../models/Comment");

//  Create Ticket (Employee/Agent/Admin)
exports.createTicket = async (req, res) => {
  const { title, description, department, departmentType, priority } = req.body;

  if (!title?.trim() || !description?.trim()) {
    return res.status(400).json({ message: "title and description are required" });
  }

  if (!department || !mongoose.Types.ObjectId.isValid(department)) {
    return res.status(400).json({ message: "Invalid department" });
  }

  if (!departmentType?.trim()) {
    return res.status(400).json({ message: "Department type is required" });
  }

  // check department exists
  const dep = await Department.findById(department);
  if (!dep) return res.status(400).json({ message: "Invalid department" });

  
  const ok = dep.types?.some((t) => t.name === departmentType);
  if (!ok) return res.status(400).json({ message: "Invalid department type" });

  const ticket = await Ticket.create({
    title: title.trim(),
    description: description.trim(),
    department,
    departmentType: departmentType.trim(), 
    priority,
    createdBy: req.user._id,
    timeline: [{ action: "CREATED", message: "Ticket created", by: req.user._id }],
  });

  const populated = await Ticket.findById(ticket._id)
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role")
    .populate("timeline.by", "fullName role");

  res.status(201).json(populated);
};


//  My Tickets
exports.getMyTickets = async (req, res) => {
  const tickets = await Ticket.find({ createdBy: req.user._id })
    .sort({ createdAt: -1 })
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role");

  res.json(tickets);
};

// Get Ticket By Id (with timeline.by populate)
exports.getTicketById = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id)
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role")
    .populate("timeline.by", "fullName role");

  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  res.json(ticket);
};

//  Update Status (Agent/Admin)
exports.updateStatus = async (req, res) => {
  const { status } = req.body;

  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  ticket.status = status;
  ticket.timeline.push({
    action: "STATUS_CHANGED",
    message: `Status changed to ${status}`,
    by: req.user._id,
  });

  await ticket.save();

  const populated = await Ticket.findById(ticket._id)
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role")
    .populate("timeline.by", "fullName role");

  res.json(populated);
};

//  Assign Ticket (Agent/Admin)
exports.assignTicket = async (req, res) => {
  const { assignedTo } = req.body;

  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  ticket.assignedTo = assignedTo;
  ticket.timeline.push({
    action: "ASSIGNED",
    message: "Ticket assigned",
    by: req.user._id,
  });

  await ticket.save();

  const populated = await Ticket.findById(ticket._id)
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role");

  res.json(populated);
};

exports.addComment = async (req, res) => {
  const { body } = req.body;

  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  const comment = await Comment.create({
    ticket: ticket._id,
    author: req.user._id,
    body,
  });

  ticket.timeline.push({
    action: "COMMENT_ADDED",
    message: "Comment added",
    by: req.user._id,
  });

  await ticket.save();

  const populatedComment = await Comment.findById(comment._id).populate("author", "fullName role");
  res.status(201).json(populatedComment);
};

exports.getTicketWithComments = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id)
    .populate("department", "name code")
    .populate("createdBy", "fullName email role")
    .populate("assignedTo", "fullName email role")
    .populate("timeline.by", "fullName role");

  if (!ticket) return res.status(404).json({ message: "Ticket not found" });

  const comments = await Comment.find({ ticket: ticket._id })
    .sort({ createdAt: 1 })
    .populate("author", "fullName role");

  res.json({ ticket, comments });
};
