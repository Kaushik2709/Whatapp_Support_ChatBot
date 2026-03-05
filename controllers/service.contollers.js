import { GoogleGenerativeAI } from "@google/generative-ai";
import { Order } from "../models/order.models.js";
import { ChatLog } from "../models/ChatLog.models.js";
import { Ticket } from "../models/TicketSchema.models.js";
import pkg from 'twilio';
const { twiml } = pkg;

export const whatsappWebhook = async (req, res) => {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const { Body, From } = req.body;
    const phone = From;
    const userMessage = Body;

    const response = new twiml.MessagingResponse();

    try {
        // Simple logic for intent detection via Gemini
        const prompt = `
        You are an AI Support Bot for an e-commerce store.
        Your task is to classify and respond to user messages:
        1. If inquiring about order status:
           - If Order ID is present, respond with exactly: "ORDER_STATUS: <orderId>"
           - If Order ID is missing, ask the user for it.
        2. If asking about return policy:
           - Respond with: "RETURN_POLICY: We offer a 30-day return policy for unused items in original packaging."
        3. If requesting a refund or having a high-priority complaint:
           - Respond with: "ESCALATE: <short reason>"
        4. Otherwise, provide a concise, helpful answer.

        User Message: "${userMessage}"
        `;

        const result = await model.generateContent(prompt);
        let aiResponse = result.response.text().trim();

        let finalReply = aiResponse;

        if (aiResponse.includes("ORDER_STATUS:")) {
            const orderId = aiResponse.split("ORDER_STATUS:")[1].trim().replace(/[^a-zA-Z0-9]/g, '');
            const order = await Order.findOne({ orderId });
            if (order) {
                finalReply = `Order #${orderId} Status: ${order.status}. Expected delivery: ${order.expectedDelivery}.`;
            } else {
                finalReply = `I couldn't find an order with ID #${orderId}. Please verify the ID and try again.`;
            }
        } else if (aiResponse.includes("RETURN_POLICY:")) {
            finalReply = aiResponse.replace("RETURN_POLICY:", "").trim();
        } else if (aiResponse.includes("ESCALATE:")) {
            const reason = aiResponse.split("ESCALATE:")[1].trim();
            await Ticket.create({ phone, issue: reason, priority: "High" });
            finalReply = "I've flagged this for our support team. A human representative will get back to you soon on this number.";
        }

        // Log conversation
        await ChatLog.create({
            phone,
            message: userMessage,
            reply: finalReply
        });

        response.message(finalReply);
        res.set('Content-Type', 'text/xml');
        res.status(200).send(response.toString());

    } catch (error) {
        console.error("AI Bot Error:", error);
        response.message("I'm sorry, I'm experiencing some technical difficulties. Please try again later.");
        res.set('Content-Type', 'text/xml');
        res.status(200).send(response.toString());
    }
};
