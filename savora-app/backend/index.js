import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import menuRoutes from "./routes/menuRoutes.js"; // <-- 1. ADDED THIS IMPORT
import orderRoutes from "./routes/orderRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes); // <-- 2. Mount it
app.use("/api/reservations", reservationRoutes); // <-- 3. Mount it

// Base Route Verification
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", message: "Savora backend operational" });
});

app.listen(PORT, () => {
  console.log(`🚀 Savora Server streaming dynamically on port ${PORT}`);
});
