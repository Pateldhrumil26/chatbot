import express from "express";
import cors from "cors";
import chatbotRoutes from "./routes/chatbot.route.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/bot/v1", chatbotRoutes);

export default app;
