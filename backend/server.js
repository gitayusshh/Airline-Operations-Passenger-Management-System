require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");
const adminRoutes = require("./routes/adminRoutes");
const errorHandler = require("./middleware/error");
const app = express(),
  server = http.createServer(app);
const io = new Server(server, {

  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  },
});
app.use((req, res, next) => {
  req.io = io;
  next();
});


app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(
  "/api/auth",
  rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }),
  authRoutes,
);
app.get("/api/health", (req, res) =>
  res.json({ status: "ok", service: "Airline Operations API" }),
);

app.use("/api/admin", adminRoutes);
app.use("/api", resourceRoutes);
app.use((req, res) => res.status(404).json({ message: "API route not found" }));
app.use(errorHandler);
io.on("connection", (socket) => {
  socket.on("join", (userId) => {
    if (userId) socket.join(`user:${userId}`);
  });
});


const port = process.env.PORT || 5000;
connectDB()
  .then(() => server.listen(port, () => console.log(`API running on ${port}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
