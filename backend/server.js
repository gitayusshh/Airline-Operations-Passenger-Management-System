// require("dotenv").config();
// const express = require("express");
// const http = require("http");
// const cors = require("cors");
// const helmet = require("helmet");
// const morgan = require("morgan");
// const rateLimit = require("express-rate-limit");
// const { Server } = require("socket.io");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const resourceRoutes = require("./routes/resourceRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const errorHandler = require("./middleware/error");
// const app = express(),
//   server = http.createServer(app);
// const io = new Server(server, {

//   cors: {
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     methods: ["GET", "POST", "PATCH", "DELETE"],
//   },
// });
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });


// app.use(helmet());
// app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
// app.use(express.json({ limit: "1mb" }));
// app.use(morgan("dev"));
// app.use(
//   "/api/auth",
//   rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }),
//   authRoutes,
// );
// app.get("/api/health", (req, res) =>
//   res.json({ status: "ok", service: "Airline Operations API" }),
// );

// app.use("/api/admin", adminRoutes);
// app.use("/api", resourceRoutes);
// app.use((req, res) => res.status(404).json({ message: "API route not found" }));
// app.use(errorHandler);
// io.on("connection", (socket) => {
//   socket.on("join", (userId) => {
//     if (userId) socket.join(`user:${userId}`);
//   });
// });


// const port = process.env.PORT || 5000;
// connectDB()
//   .then(() => server.listen(port, () => console.log(`API running on ${port}`)))
//   .catch((err) => {
//     console.error(err);
//     process.exit(1);
//   });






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

const app = express();
const server = http.createServer(app);

// Frontend URL
const clientUrl =
  process.env.CLIENT_URL ||
  "http://localhost:5173";

// CORS configuration
const corsOptions = {
  origin: clientUrl,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// Socket.IO setup
const io = new Server(server, {
  cors: corsOptions,
});

// Attach Socket.IO to requests
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Security and middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Airline Operations API",
  });
});

// Authentication routes
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
  authRoutes
);

// Admin routes
app.use("/api/admin", adminRoutes);

// Resource routes
app.use("/api", resourceRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

// Error handler
app.use(errorHandler);

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("join", (userId) => {
    if (userId) {
      socket.join(`user:${userId}`);
      console.log(`User joined room: user:${userId}`);
    }
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
      console.log(`Allowed frontend origin: ${clientUrl}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
