# 🤖 WhatsApp AI Support Bot

An intelligent, AI-powered WhatsApp support bot built with **Node.js**, **Express**, **Twilio**, and **Google Gemini AI**. This bot handles customer queries like order tracking, return policies, and automatically escalates high-priority issues to human agents.

---

## ✨ Features

- **📦 Real-time Order Tracking**: Fetches order status and delivery dates directly from the MongoDB database.
- **📜 AI Return Policy Assistant**: Uses Google Gemini to answer questions about returns and refunds.
- **🚨 Smart Escalation**: Automatically detects high-priority complaints or refund requests and creates a support ticket in the database.
- **📝 Conversation Logging**: Logs every user message and bot response for auditing and analytics.
- **🚀 Gemini 1.5 Flash Integration**: Lightning-fast AI responses using Google's latest lightweight model.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express
- **AI Engine**: Google Generative AI (Gemini 1.5 Flash)
- **Messaging**: Twilio WhatsApp API
- **Database**: MongoDB (Mongoose ODM)
- **Tools**: Postman, Twilio Sandbox, Ngrok

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) installed.
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and URI.
- [Google AI Studio](https://aistudio.google.com/app/apikey) API Key.
- [Twilio Account](https://www.twilio.com/) (for WhatsApp Sandbox).

### 2. Installation
```bash
git clone https://github.com/Kaushik2709/Whatapp_Support_ChatBot.git
cd Whatapp_Support_ChatBot
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory and add the following:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
ACCOUNT_SID=your_twilio_account_sid
AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE=whatsapp:your_twilio_sandbox_number
```

### 4. Seed Database
Add some sample orders to test the tracking feature:
```bash
node scripts/seedData.js
```

### 5. Start the Server
```bash
npm run dev
```

---

## 🧪 Testing

### Using Postman
1. Set method to **POST**.
2. URL: `http://localhost:5000/api/whatsapp`
3. Body: Select `x-www-form-urlencoded`.
4. Add keys:
   - `Body`: "Where is my order ORD123?"
   - `From`: "whatsapp:+1234567890"

### Using Twilio Sandbox
1. Use **Ngrok** to expose your local port: `ngrok http 5000`.
2. Copy the Ngrok URL (e.g., `https://xyz.ngrok-free.app`).
3. Paste it into the Twilio Sandbox "When a message comes in" field as: `https://xyz.ngrok-free.app/api/whatsapp`.
4. Send a WhatsApp message to your sandbox number!

---

## 📂 Project Structure
```text
├── connectDB/        # Database connection logic
├── controllers/      # AI logic & Webhook handlers
├── models/           # Mongoose schemas (Order, Ticket, ChatLog)
├── routes/           # API routes
├── scripts/          # Database seeding scripts
├── server.js         # Entry point
└── .env              # Secrets
```
