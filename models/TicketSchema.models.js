import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema({
  phone: String,
  issue: String,
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium"
  },
  status: {
    type: String,
    default: "Open"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Ticket = mongoose.model("Ticket", TicketSchema);