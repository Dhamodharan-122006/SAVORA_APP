// File path: backend/routes/reservationRoutes.js
import express from "express";
import {
  createReservation,
  getUserReservations,
  getAllReservations,
} from "../controllers/reservationController.js";

const router = express.Router();

router.post("/", createReservation);
router.get("/user/:userId", getUserReservations);
router.get("/admin", getAllReservations);

export default router;
