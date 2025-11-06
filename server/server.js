// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const bodyParser = require("body-parser");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(bodyParser.json());

// simple POST fallback
app.post("/location", (req, res) => {
  const { userId, lat, lon, ts } = req.body;
  console.log("POST location:", userId, lat, lon);
  io.emit("location:update", { userId, lat, lon, ts });
  res.sendStatus(200);
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("location:update", (data) => {
    console.log("Received:", data);
    socket.broadcast.emit("location:update", data); // forward to others
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
