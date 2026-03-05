import express from "express";
import dotenv from "dotenv";
import dns from "dns";
import { connectDB } from "./connectDB/connectDB.js";
import whatsappRoutes from "./routes/whatsapp.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", whatsappRoutes);

app.get("/", (req, res) => {
  res.send("WhatsApp AI Support Bot is running!");
});

dns.setServers(["8.8.8.8"]);
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port http://localhost:${PORT}`);
});
