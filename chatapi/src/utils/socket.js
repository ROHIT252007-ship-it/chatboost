const { Server } = require("socket.io");
const { getIdbyToken } = require("./jwt");
const { sevemessage } = require("../model/user.modal.js");
const initserver = (server) => {
  let io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });
  const usersocketmap = {};

  io.on("connection", (socket) => {
    socket.on("register", async (token) => {
      const userid = await getIdbyToken(token);
      usersocketmap[userid] = socket.id;
    });
    socket.on("send-message", async (data) => {
      const { token, toid, message } = data;
      const userid = await getIdbyToken(token);
      const tosocketid = usersocketmap[toid];

      const messsave = await sevemessage(userid, toid, message);
      if (tosocketid) {
        io.to(tosocketid).emit("receive-message", {
          userid,
          message,
        });
      }
    });
    socket.on("disconnect", () => {});
  });
};

module.exports = { initserver };
