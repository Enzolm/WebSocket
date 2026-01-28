const io = require("socket.io")(3000, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});
const users = [];

io.on("connection", (socket) => {
  console.log("Total clients:", io.engine.clientsCount);
  console.log("Socket ID:", socket.id);
  socket.on("send-message", (data, senderId) => {
    console.log("Received message:", data, "from sender ID:", senderId);
    io.emit("message-update", data, senderId);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected. Total clients:", io.engine.clientsCount);
    const index = users.findIndex((user) => user.id === socket.id);
    if (index !== -1) {
      console.log("User disconnected:", users[index].pseudo);
      users.splice(index, 1);
    }
    io.emit("update-user-connected", users);
    console.log("Current users:", users);
  });

  socket.on("user-disconnect", (id) => {
    console.log("User requested disconnect:", id);
    const index = users.findIndex((user) => user.id === id);
    if (index !== -1) {
      console.log("User disconnected:", users[index].pseudo);
      users.splice(index, 1);
    }
    io.emit("update-user-connected", users);
    console.log("Current users:", users);
  });

  socket.on("Sender-are-scribing", (id, bool, pseudo) => {
    console.log("Sender-are-scribing:", id, bool, pseudo);
    io.emit("Receiver-are-scribing", id, bool, pseudo);
  });

  socket.on("new-user", (id, pseudo) => {
    console.log("New user connected:", pseudo);
    users.push({ id: id, pseudo: pseudo });
    io.emit("update-user-connected", users);
    console.log("Current users:", users);
  });
});

console.log("Socket.IO server running on port 3000");
