const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const PORT = 3000;

app.use(express.static("public"));

// Simple bot logic
function getBotReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello")) {
    return "👋 Hello! How can I help you today?";
  } else if (msg.includes("how are you")) {
    return "😊 I'm just a bot, but I'm doing great! What about you?";
  } else if (msg.includes("your name")) {
    return "🤖 I'm Realtime Chatbot, your smart assistant!";
  } else if (msg.includes("bye")) {
    return "👋 Goodbye! Have a great day!";
  } else if (msg.includes("time")) {
    return "⏰ Current time is " + new Date().toLocaleTimeString();
  } else {
    return "🤔 Sorry, I didn’t understand that. Can you rephrase?";
  }
}

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  socket.on("chat message", (msg) => {
    io.emit("chat message", "🧑 You: " + msg); // show user message
    setTimeout(() => {
      const reply = getBotReply(msg);
      io.emit("chat message", "🤖 Bot: " + reply);
    }, 600); // small delay for realism
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

http.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
