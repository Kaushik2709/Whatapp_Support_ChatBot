import express from "express";
import { whatsappWebhook } from "../controllers/service.contollers.js";

const router = express.Router();

router.post("/whatsapp", whatsappWebhook);

export default router;
