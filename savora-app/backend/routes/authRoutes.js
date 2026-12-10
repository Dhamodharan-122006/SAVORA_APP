// File path: backend/routes/authRoutes.js
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js"; // <-- Added loginUser here

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser); // <-- New login route mapped!

export default router;
