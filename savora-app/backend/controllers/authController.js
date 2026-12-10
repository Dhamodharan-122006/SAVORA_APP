// File path: backend/controllers/authController.js
import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "savora_super_secret_key_change_me";

// --- REGISTRATION LOGIC (Existing) ---
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ error: "Please fill out all required fields." });
  }

  try {
    const userExistCheck = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email.toLowerCase().trim()],
    );
    if (userExistCheck.rows.length > 0) {
      return res
        .status(400)
        .json({ error: "An account with this email already exists." });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // MODIFIED: Added 'role' to RETURNING so new users get their default 'user' badge instantly
    const newUser = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, role, created_at",
      [name.trim(), email.toLowerCase().trim(), passwordHash],
    );

    const token = jwt.sign({ id: newUser.rows[0].id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(201).json({
      message: "Account created successfully!",
      token,
      user: newUser.rows[0],
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};

// --- LOGIN LOGIC (NEW) ---
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "Please provide both email and password." });
  }

  try {
    // 1. Find the user by email
    const userQuery = await pool.query("SELECT * FROM users WHERE email = $1", [
      email.toLowerCase().trim(),
    ]);

    if (userQuery.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const user = userQuery.rows[0];

    // 2. Compare the typed password with the securely hashed database password
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password." }); // Keeping error vague for security
    }

    // 3. Generate a new login token
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });

    // 4. Send back success
    return res.status(200).json({
      message: "Welcome back!",
      token,
      // MODIFIED: 'role' is now officially sent to the frontend for the Bouncer route!
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
};
