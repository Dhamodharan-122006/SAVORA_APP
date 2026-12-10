// File path: frontend/src/pages/Kitchen.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Kitchen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all orders from the new backend route
  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/orders/kitchen");
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Failed to load orders", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // Premium Feature: Auto-refresh the kitchen display every 10 seconds!
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, []);

  // Handle the status upgrade button click
  const advanceStatus = async (orderId, currentStatus) => {
    let newStatus = "";
    if (currentStatus === "Preparing") newStatus = "Ready";
    else if (currentStatus === "Ready") newStatus = "Delivered";
    else return; // If it's already delivered, do nothing

    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      if (response.ok) {
        fetchOrders(); // Instantly refresh the screen with the new status
      }
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      {/* Kitchen Navigation */}
      <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-widest text-amber-500 uppercase">
              Savora Kitchen Control
            </span>
          </div>
          <Link
            to="/menu"
            className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors"
          >
            Exit to Menu
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Live <span className="text-amber-500">Orders</span>
          </h1>
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-500">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            System Active
          </div>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-800 border-t-amber-500" />
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-neutral-900 bg-zinc-900 py-20 text-center">
            <h2 className="text-xl font-bold text-neutral-500">
              No active orders
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              The kitchen is currently quiet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => (
              <div
                key={order.order_id}
                className="flex flex-col rounded-2xl border border-neutral-900 bg-zinc-900 p-6 shadow-xl transition-all hover:border-neutral-800"
              >
                {/* Order Header */}
                <div className="mb-4 flex items-start justify-between border-b border-neutral-800 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Order #{order.order_id}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {order.customer_name}
                    </h3>
                  </div>

                  {/* Dynamic Status Badge */}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                      order.status === "Preparing"
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                        : order.status === "Ready"
                          ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                          : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Order Items */}
                <div className="mb-6 flex-1 space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Items to Cook:
                  </h4>
                  <ul className="space-y-2">
                    {order.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between text-sm text-neutral-300"
                      >
                        <span>
                          <span className="font-bold text-amber-500">
                            {item.quantity}x
                          </span>{" "}
                          {item.item_name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer & Action Button */}
                <div className="flex items-center justify-between border-t border-neutral-800 pt-4">
                  <span className="text-lg font-black text-white">
                    ₹{order.total_amount}
                  </span>

                  {order.status !== "Delivered" && (
                    <button
                      onClick={() =>
                        advanceStatus(order.order_id, order.status)
                      }
                      className={`rounded-xl px-6 py-2.5 text-sm font-bold tracking-wide transition-all active:scale-95 ${
                        order.status === "Preparing"
                          ? "bg-amber-500 text-black hover:bg-amber-400"
                          : "bg-blue-500 text-white hover:bg-blue-400"
                      }`}
                    >
                      {order.status === "Preparing"
                        ? "Mark Ready"
                        : "Mark Delivered"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
