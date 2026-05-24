import mongoose from "mongoose";

const userMessageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      default: "user",
      enum: ["user"]
    },
    text: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("UserMessage", userMessageSchema);
