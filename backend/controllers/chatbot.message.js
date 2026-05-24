import UserMessage from "../models/bot.model.js";
import BotMessage from "../models/user.model.js";
import { getBotResponse } from "../services/botResponse.service.js";

export const handleChatMessage = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const userMsg = await UserMessage.create({ text });

    const botReplyText = getBotResponse(text.toLowerCase().trim());
    const botMsg = await BotMessage.create({ text: botReplyText });

    res.status(200).json({
      userMessage: userMsg.text,
      botMessage: botMsg.text
    });

  } catch (error) {
    console.error("Chat Controller Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
