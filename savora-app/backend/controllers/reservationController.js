// File path: backend/controllers/reservationController.js
import pool from "../config/db.js";

// 1. CREATE: Book a new table
export const createReservation = async (req, res) => {
  const { userId, date, time, guests, specialRequests } = req.body;

  if (!userId || !date || !time || !guests) {
    return res
      .status(400)
      .json({ error: "Date, time, and guest count are required." });
  }

  try {
    const result = await pool.query(
      "INSERT INTO reservations (user_id, reservation_date, reservation_time, guests, special_requests) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [userId, date, time, guests, specialRequests || ""],
    );
    return res.status(201).json({
      message: "Table reserved successfully!",
      reservation: result.rows[0],
    });
  } catch (error) {
    console.error("Reservation error:", error);
    return res.status(500).json({ error: "Failed to secure reservation." });
  }
};

// 2. READ: Get reservations for a specific diner
export const getUserReservations = async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM reservations WHERE user_id = $1 ORDER BY reservation_date DESC, reservation_time DESC",
      [userId],
    );
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Fetch reservations error:", error);
    return res.status(500).json({ error: "Failed to load your reservations." });
  }
};

// 3. READ ALL: Get all reservations for the Restaurant Host Stand
export const getAllReservations = async (req, res) => {
  try {
    const queryText = `
      SELECT r.*, u.name as customer_name, u.email
      FROM reservations r
      JOIN users u ON r.user_id = u.id
      ORDER BY r.reservation_date ASC, r.reservation_time ASC;
    `;
    const result = await pool.query(queryText);
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Fetch all reservations error:", error);
    return res.status(500).json({ error: "Failed to load host stand data." });
  }
};
