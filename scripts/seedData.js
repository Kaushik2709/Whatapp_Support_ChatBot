import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";
import { Order } from "../models/order.models.js";

dotenv.config();
dns.setServers(["8.8.8.8"]);

const seedOrders = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing orders (optional)
        // await Order.deleteMany({});

        const orders = [
            {
                orderId: "ORD123",
                userPhone: "whatsapp:+1234567890",
                status: "Shipped",
                expectedDelivery: "March 10, 2026"
            },
            {
                orderId: "ORD456",
                userPhone: "whatsapp:+0987654321",
                status: "Processing",
                expectedDelivery: "March 15, 2026"
            }
        ];

        for (const order of orders) {
            await Order.findOneAndUpdate({ orderId: order.orderId }, order, { upsert: true });
        }

        console.log("Orders seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedOrders();
