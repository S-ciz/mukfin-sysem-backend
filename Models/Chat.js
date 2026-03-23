import { Schema, model } from "mongoose";

const ChatSchema = new Schema({
  sender: {
    type: String,
    required: true,
  },
  receiver: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
 
  delivered: {
    type: Boolean,
    default: true,
   
  }
});

export const Chat = model("chat", ChatSchema);
  