import express from "express";
import { handleChatMessage } from "../controllers/chatbot.message.js";

const router = express.Router();

router.post("/message", handleChatMessage);

export default router;
