import mongoose from "mongoose";

const botMessageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      default: "bot",
      enum: ["bot"]
    },
    text: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("BotMessage", botMessageSchema);
