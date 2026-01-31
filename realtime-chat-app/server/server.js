require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();
const server = http.createServer(app);

// =========================
/* SOCKET SETUP */
// =========================
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", socket => {
  console.log("Socket connected:", socket.id);
});


// =========================
/* MIDDLEWARE */
// =========================
app.use(cors());

app.use(express.json());   // ✅ CRITICAL — parses req.body


// =========================
/* ROUTES */
// =========================
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);


// =========================
/* DB CONNECT */
// =========================
connectDB();


// =========================
/* START SERVER */
// =========================
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
