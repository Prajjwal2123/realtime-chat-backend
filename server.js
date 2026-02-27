require("dotenv").config();
const http = require("http");
const app = require("./src/app");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const Message = require("./src/models/Message");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// store online users
const onlineUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // user joins with MongoDB userId
  socket.on("join", (userId) => {
    onlineUsers[userId] = socket.id;
    console.log("User joined:", userId);
  });

  // send message
  socket.on("sendMessage", async (data) => {
    try {
      // save in MongoDB
      const newMessage = await Message.create({
        senderId: data.senderId,
        receiverId: data.receiverId,
        content: data.content
      });

      // send to receiver if online
      const receiverSocketId = onlineUsers[data.receiverId];

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receiveMessage", newMessage);
      }

      // also send back to sender
      socket.emit("receiveMessage", newMessage);

      console.log("Message saved and sent");

    } catch (err) {
      console.log("Error saving message:", err.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB connected");

  server.listen(3000, () => {
    console.log("Server running on port 3000");
  });
})
.catch(err => console.log(err));