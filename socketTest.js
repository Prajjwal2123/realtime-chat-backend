const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

// 👇 apna MongoDB user _id yaha daalo
const USER_ID = "6987103a769f26200d73efbe";

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  // join with real MongoDB user id
  socket.emit("join", USER_ID);

  console.log("Joined as:", USER_ID);

  // send test message after join
  setTimeout(() => {

    const messageData = {
      senderId: USER_ID,
      receiverId: USER_ID, // test ke liye same user
      content: "🚀 Final realtime test message"
    };

    console.log("Sending message:", messageData);

    socket.emit("sendMessage", messageData);

  }, 1000);
});

// receive message
socket.on("receiveMessage", (msg) => {
  console.log("✅ Message received:");
  console.log(msg);
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});

// error handling
socket.on("connect_error", (err) => {
  console.log("Connection error:", err.message);
});