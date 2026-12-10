// File path: backend/controllers/orderController.js
import pool from "../config/db.js";

export const processCheckout = async (req, res) => {
  const { userId, cartItems, totalAmount } = req.body;

  if (!userId || !cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: "Invalid order data." });
  }

  try {
    const orderResult = await pool.query(
      "INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING id",
      [userId, totalAmount],
    );

    const newOrderId = orderResult.rows[0].id;

    for (const item of cartItems) {
      await pool.query(
        "INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_purchase) VALUES ($1, $2, $3, $4)",
        [newOrderId, item.id, item.quantity, item.price],
      );
    }

    return res
      .status(201)
      .json({ message: "Order placed successfully!", orderId: newOrderId });
  } catch (error) {
    console.error("Checkout error:", error);
    return res.status(500).json({ error: "Failed to process checkout." });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const queryText = `
      SELECT 
        o.id AS order_id, o.total_amount, o.status, o.created_at, u.name AS customer_name,
        json_agg(json_build_object('item_name', m.name, 'quantity', oi.quantity)) AS items
      FROM orders o
      JOIN users u ON o.user_id = u.id
      JOIN order_items oi ON o.id = oi.order_id
      JOIN menu_items m ON oi.menu_item_id = m.id
      GROUP BY o.id, u.name
      ORDER BY o.created_at DESC;
    `;
    const result = await pool.query(queryText);
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching kitchen orders:", error);
    return res
      .status(500)
      .json({ error: "Failed to retrieve kitchen orders." });
  }
};

export const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status)
    return res.status(400).json({ error: "Status update string required." });

  try {
    const result = await pool.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id],
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Order not found." });
    return res
      .status(200)
      .json({ message: "Order status advanced!", order: result.rows[0] });
  } catch (error) {
    console.error("Error modifying order status:", error);
    return res.status(500).json({ error: "Database update failed." });
  }
};

export const getUserOrders = async (req, res) => {
  const { userId } = req.params;

  try {
    const queryText = `
      SELECT 
        o.id AS order_id, o.total_amount, o.status, o.created_at,
        json_agg(json_build_object('item_name', m.name, 'quantity', oi.quantity)) AS items
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN menu_items m ON oi.menu_item_id = m.id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC;
    `;
    const result = await pool.query(queryText, [userId]);
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    return res.status(500).json({ error: "Failed to retrieve order history." });
  }
};
