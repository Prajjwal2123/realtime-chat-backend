# Realtime Chat Backend with Socket.IO and MongoDB

 Project Overview

This project is a **Realtime Chat Backend** built using **Node.js, Express, Socket.IO, and MongoDB** that enables instant messaging between users. Unlike traditional REST-based messaging systems that require constant refreshing, this backend uses **WebSockets** to deliver messages instantly with very low latency.

The system manages **user connections, chat rooms, message delivery, and message persistence in MongoDB**, ensuring that messages are stored safely and can be retrieved later.

This backend can be connected to any frontend such as **React, Angular, mobile apps, or even another Node.js client**.

---

Why this project is useful

Modern applications require **realtime communication**, such as:

* Messaging apps (WhatsApp, Telegram, Discord)
* Customer support chat systems
* Live collaboration tools
* Multiplayer games
* Notification systems
* Team communication platforms

This project demonstrates how realtime communication works at the backend level using **industry-standard technologies**.

It also shows how to combine:

* WebSockets for realtime communication
* REST APIs for data access
* MongoDB for persistent storage

---

## ⚙️ Tech Stack

### Backend

* Node.js
* Express.js

### Realtime Communication

* Socket.IO

### Database

* MongoDB
* Mongoose

### Testing / Client

* Socket.IO Client
* Postman (API testing)

### Tools

* Git
* GitHub
* VS Code

---

 Core Concepts Implemented

### 1. WebSocket Connection

Users connect to the server using Socket.IO and receive a unique socket ID.

### 2. User Room System

Each user joins a private room using their userId, allowing direct messaging.

```
socket.join(userId)
```

### 3. Send Message in Realtime

When a user sends a message:

* Message is saved to MongoDB
* Message is instantly delivered to receiver

```
socket.emit("sendMessage")
```

### 4. Receive Message Instantly

Receiver gets message without refreshing the app.

```
socket.on("receiveMessage")
```

### 5. Message Persistence

Messages are stored in MongoDB so chat history is not lost.

---

Project Structure

```
realtime-chat-backend
│
├── models/
│   └── Message.js
│
├── socket/
│   └── socket.js
│
├── server.js
├── socketTest.js
└── package.json
```

---

 Features

✅ Realtime messaging using Socket.IO
✅ MongoDB message storage
✅ User-specific private rooms
✅ Instant message delivery
✅ Backend structured for frontend integration
✅ Clean and scalable architecture

---

 How it works (Flow)

1. User connects to server
2. User joins their unique room
3. User sends message
4. Server saves message in MongoDB
5. Server emits message to receiver room
6. Receiver instantly gets message

---

 Example Use Cases

This backend can be used in:

* Chat applications
* Customer support systems
* Internal company chat tools
* Gaming chat systems
* Realtime notification services
* Social media apps

---

 Learning Outcomes

Through this project, I learned:

* How WebSockets work internally
* How realtime apps are built
* How Socket.IO manages rooms and events
* How to integrate MongoDB with realtime systems
* Backend architecture for scalable applications

---

## 👨‍💻 Author

Developed by [prajjwal sharma]

GitHub: https://github.com/Prajjwal2123
