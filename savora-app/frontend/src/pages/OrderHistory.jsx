// File path: frontend/src/pages/OrderHistory.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function OrderHistory() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");

  useEffect(() => {
    if (!user.id) {
      navigate("/login");
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/my-orders/${user.id}`,
        );
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error("Failed to load history", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
    // Auto-refresh so the user sees when the kitchen marks it "Ready"
    const interval = setInterval(fetchMyOrders, 5000);
    return () => clearInterval(interval);
  }, [navigate, user.id]);

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      {/* Mini Navigation */}
      <nav className="border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            to="/menu"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-amber-500 transition-colors"
          >
            ← Back to Menu
          </Link>
          <span className="text-lg font-bold tracking-widest text-amber-500 uppercase">
            Savora
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Order <span className="text-amber-500">History</span>
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            {user.name}'s Culinary Journey
          </p>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-800 border-t-amber-500" />
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-neutral-900 bg-zinc-900 py-20 text-center">
            <div className="mb-4 text-6xl opacity-50 grayscale">🧾</div>
            <h2 className="text-xl font-bold text-white">No past orders</h2>
            <Link
              to="/menu"
              className="mt-6 inline-block rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition-all hover:bg-amber-400"
            >
              Start Exploring
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.order_id}
                className="flex flex-col gap-4 rounded-2xl border border-neutral-900 bg-zinc-900 p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Order #{order.order_id}
                    </span>

                    {/* Live Status Badge */}
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                        order.status === "Preparing"
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-pulse"
                          : order.status === "Ready"
                            ? "bg-blue-500/10 text-blue-500 border border-blue-500/20 animate-bounce"
                            : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <p className="text-sm text-neutral-300">
                    {order.items
                      .map((i) => `${i.quantity}x ${i.item_name}`)
                      .join(", ")}
                  </p>
                </div>

                <div className="flex flex-col items-start sm:items-end">
                  <span className="text-lg font-black text-white">
                    ₹{order.total_amount}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {new Date(order.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
