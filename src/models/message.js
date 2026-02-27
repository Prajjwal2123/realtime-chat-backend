const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
{
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
},
{ timestamps: true }
);

// FIX: prevents overwrite error
module.exports =
  mongoose.models.Message ||
  mongoose.model("Message", messageSchema);