const Message = require("../models/Message");

const onlineUsers = new Set();

function socketHandler(io) {

  io.on("connection", socket => {

    socket.on("join", username => {
      socket.username = username;
      onlineUsers.add(username);
      io.emit("online-users", [...onlineUsers]);
    });

    socket.on("message", async data => {

      const msg = await Message.create({
        user: data.user,
        text: data.text
      });

      io.emit("message", msg);
    });

    socket.on("disconnect", () => {
      if (socket.username) {
        onlineUsers.delete(socket.username);
        io.emit("online-users", [...onlineUsers]);
      }
    });

  });
}

module.exports = socketHandler;
