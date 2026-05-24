import { getBotResponse } from "../services/botResponse.service.js";
import UserMessage from "../models/bot.model.js";
import BotMessage from "../models/user.model.js";

const chatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("sendMessage", async (text) => {
      if (!text?.trim()) return;

      const userMsg = await UserMessage.create({ text });

      const botReply = getBotResponse(text.toLowerCase().trim());
      const botMsg = await BotMessage.create({ text: botReply });

      socket.emit("receiveMessage", {
        user: userMsg.text,
        bot: botMsg.text
      });
    });
    

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

export default chatSocket;
