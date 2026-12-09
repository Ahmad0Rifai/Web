import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2121032805"
  });
});

app.use("/events", eventRoutes);
app.use("/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

// Handle 404 for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

// Global error handler for 500 Server Errors
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;
