import mongoose from "mongoose";

const ChatLogSchema = new mongoose.Schema({
  phone: String,
  message: String,
  reply: String,
  time: {
    type: Date,
    default: Date.now
  }
});

export const ChatLog = mongoose.model("ChatLog", ChatLogSchema);