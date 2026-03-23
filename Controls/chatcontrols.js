import { Chat } from "../Models/Chat.js";

export default class ChatControls {
  static async sendMessage(from, to, message) {

    
    try {
        
      let newChat = new Chat({
        sender: from,
        receiver: to,
        message: message,
      });

    

      let res = await newChat.save();

      console.log(res)
      return { success: true, data: res };
    } catch (error) {

        console.log(error)
      throw new Error(
        JSON.stringify({
          success: false,
          data: null,
          error: error.message,
        }),
      );
    }
  }

  static async getMessagesBetweenTwoUsers(user_1_id, user_2_id) {
    try {
      let chats = await Chat.find({
        $or: [
          { sender: user_1_id, receiver: user_2_id },
          { sender: user_2_id, receiver: user_1_id },
        ],
      }); //[]

      return { success: true, data: chats };
    } catch (error) {
      throw new Error(
        JSON.stringify({
          success: false,
          data: null,
          error: error.message,
        }),
      );
    }
  }
}
