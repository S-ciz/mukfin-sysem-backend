import express from "express";
import ChatControls from "../Controls/chatcontrols.js";

const chatRouter = express.Router();

chatRouter.get("/chat/:user1/:user2", async (req, res) => {
  try {
    const { user1, user2 } = req.params;

    let result = await ChatControls.getMessagesBetweenTwoUsers(user1, user2);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

chatRouter.post("/chat", async (req, res)=>{

    try {
        const {sender, receiver, message} = req.body
        let result = await ChatControls.sendMessage(sender, receiver, message)
        res.status(200).json(result)
        
    } catch (error) {
        res.status(400).json({error: error.message})
        
    }
})

export default chatRouter;
