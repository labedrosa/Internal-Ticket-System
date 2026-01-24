const mongoose = require("mongoose");

/*
   Embedded Schema (Imbedded)
  timeline will be stored INSIDE the Ticket document
*/
const timelineSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true, // CREATED, STATUS_CHANGED, ASSIGNED...
    },
    message: {
      type: String,
      default: "",
    },
    at: {
      type: Date,
      default: Date.now,
    },
    by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // still can populate inside embedded
    },
  },
  { _id: false }
);

/*
   Main Ticket Schema
*/
const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"],
      default: "OPEN",
    },

    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },

    //  Referenced relations
  //  Referenced relations
department: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Department",
  required: true,
},

//  Department Type 
departmentType: {
  type: String,
  required: true,
  trim: true,
},


    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    //  Embedded relation
    
    timeline: {
      type: [timelineSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);
