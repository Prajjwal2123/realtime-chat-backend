const express = require("express");
const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

module.exports = app;
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});
