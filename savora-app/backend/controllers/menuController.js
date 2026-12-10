// File path: backend/controllers/menuController.js
import pool from "../config/db.js";

// 1. READ (Get all items)
export const getMenuItems = async (req, res) => {
  try {
    // We fetch everything so the admin can see both active and hidden items
    const result = await pool.query(
      "SELECT * FROM menu_items ORDER BY id DESC",
    );
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching menu:", error);
    return res.status(500).json({ error: "Failed to retrieve menu items." });
  }
};

// 2. CREATE (Add new food)
export const addMenuItem = async (req, res) => {
  const { name, description, price, category, image_url } = req.body;

  if (!name || !price || !category) {
    return res
      .status(400)
      .json({ error: "Name, price, and category are required." });
  }

  try {
    const result = await pool.query(
      "INSERT INTO menu_items (name, description, price, category, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [
        name,
        description,
        price,
        category,
        image_url ||
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      ], // Default image if blank
    );
    return res
      .status(201)
      .json({ message: "Dish added to menu!", item: result.rows[0] });
  } catch (error) {
    console.error("Error adding menu item:", error);
    return res.status(500).json({ error: "Failed to add item." });
  }
};

// 3. UPDATE (Edit prices or details)
export const updateMenuItem = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, image_url } = req.body;

  try {
    const result = await pool.query(
      "UPDATE menu_items SET name=$1, description=$2, price=$3, category=$4, image_url=$5 WHERE id=$6 RETURNING *",
      [name, description, price, category, image_url, id],
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Item not found." });
    return res
      .status(200)
      .json({ message: "Menu updated successfully!", item: result.rows[0] });
  } catch (error) {
    console.error("Error updating menu item:", error);
    return res.status(500).json({ error: "Failed to update item." });
  }
};

// 4. DELETE (The "Soft Delete" Toggle)
export const deleteMenuItem = async (req, res) => {
  const { id } = req.params;

  try {
    // This brilliantly flips the is_available boolean back and forth!
    const result = await pool.query(
      "UPDATE menu_items SET is_available = NOT is_available WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Item not found." });
    return res
      .status(200)
      .json({ message: "Visibility toggled!", item: result.rows[0] });
  } catch (error) {
    console.error("Error toggling visibility:", error);
    return res.status(500).json({ error: "Failed to change visibility." });
  }
};
