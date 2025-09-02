const express = require("express");
const http = require("http");
const socketIO = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

app.use(express.static("public"));

io.on("connection", socket => {
  socket.on("join-room", room => {
    socket.join(room);
    socket.to(room).emit("ready");
  });

  socket.on("offer", (offer, room) => {
    socket.to(room).emit("offer", offer);
  });

  socket.on("answer", (answer, room) => {
    socket.to(room).emit("answer", answer);
  });

  socket.on("ice-candidate", (candidate, room) => {
    socket.to(room).emit("ice-candidate", candidate);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});