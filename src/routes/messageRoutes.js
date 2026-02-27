const express = require("express");
const router = express.Router();
const Message = require("../models/message");


// SEND MESSAGE
router.post("/", async (req, res) => {
  try {

    const { senderId, receiverId, content } = req.body;

    const newMessage = new Message({
      senderId,
      receiverId,
      content
    });

    await newMessage.save();

    res.status(201).json(newMessage);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Message not saved" });

  }
});



// GET MESSAGES BETWEEN TWO USERS
router.get("/:senderId/:receiverId", async (req, res) => {

  try {

    const { senderId, receiverId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: senderId, receiverId: receiverId },
        { senderId: receiverId, receiverId: senderId }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: "Error fetching messages" });

  }

});


module.exports = router;