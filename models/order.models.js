import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderId: String,
  userPhone: String,
  status: String,
  expectedDelivery: String
});

export const Order = mongoose.model("Order", OrderSchema);