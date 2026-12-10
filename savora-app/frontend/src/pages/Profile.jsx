// File path: frontend/src/pages/Profile.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("reservations");
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get user from local storage
  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");

  useEffect(() => {
    if (!user.id) {
      navigate("/login");
      return;
    }

    const fetchUserData = async () => {
      try {
        // Fetch BOTH Orders and Reservations at the same time!
        const [ordersRes, reservationsRes] = await Promise.all([
          fetch(`http://localhost:5000/api/orders/my-orders/${user.id}`),
          fetch(`http://localhost:5000/api/reservations/user/${user.id}`),
        ]);

        const ordersData = await ordersRes.json();
        const reservationsData = await reservationsRes.json();

        setOrders(ordersData);
        setReservations(reservationsData);
      } catch (error) {
        console.error("Failed to load profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate, user.id]);

  const handleLogout = () => {
    localStorage.removeItem("savora_token");
    localStorage.removeItem("savora_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link
            to="/menu"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-amber-500 transition-colors"
          >
            ← Back to Menu
          </Link>
          <span className="text-xl font-bold tracking-widest text-amber-500 uppercase">
            Savora
          </span>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Profile Header */}
        <div className="mb-10 flex flex-col items-center gap-6 rounded-2xl border border-neutral-900 bg-zinc-900 p-8 sm:flex-row sm:justify-between shadow-2xl">
          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-3xl font-black text-black">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">
                {user.name}
              </h1>
              <p className="text-sm text-neutral-400">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl border border-red-500/20 bg-red-500/10 px-6 py-2.5 text-sm font-bold text-red-500 transition-all hover:bg-red-500 hover:text-white active:scale-95"
          >
            Sign Out
          </button>
        </div>

        {/* Custom Tab Navigation */}
        <div className="mb-8 flex gap-4 border-b border-neutral-900 pb-px overflow-x-auto">
          {["reservations", "orders", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? "border-b-2 border-amber-500 text-amber-500"
                  : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {tab === "reservations"
                ? "Table Bookings"
                : tab === "orders"
                  ? "Order History"
                  : "Account Details"}
            </button>
          ))}
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-800 border-t-amber-500" />
          </div>
        ) : (
          <div className="min-h-[400px]">
            {/* TAB 1: RESERVATIONS */}
            {activeTab === "reservations" && (
              <div className="space-y-4">
                {reservations.length === 0 ? (
                  <div className="py-12 text-center text-neutral-500">
                    No upcoming table reservations.
                  </div>
                ) : (
                  reservations.map((res) => (
                    <div
                      key={res.id}
                      className="flex items-center justify-between rounded-xl border border-neutral-900 bg-zinc-900/50 p-6 transition-all hover:border-neutral-800"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-white">
                            Table for {res.guests}
                          </h3>
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500 border border-emerald-500/20">
                            {res.status}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-400">
                          {new Date(res.reservation_date).toLocaleDateString(
                            undefined,
                            {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            },
                          )}{" "}
                          at {res.reservation_time.substring(0, 5)}
                        </p>
                        {res.special_requests && (
                          <p className="text-xs text-amber-500 mt-2 flex items-center gap-1">
                            <span>★</span> {res.special_requests}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 2: ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="py-12 text-center text-neutral-500">
                    You haven't placed any food orders yet.
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.order_id}
                      className="flex flex-col gap-4 rounded-xl border border-neutral-900 bg-zinc-900/50 p-6 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                            Order #{order.order_id}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              order.status === "Preparing"
                                ? "bg-amber-500/10 text-amber-500"
                                : order.status === "Ready"
                                  ? "bg-blue-500/10 text-blue-500"
                                  : "bg-emerald-500/10 text-emerald-500"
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
                  ))
                )}
              </div>
            )}

            {/* TAB 3: SETTINGS */}
            {activeTab === "settings" && (
              <div className="space-y-6 max-w-md">
                <div className="space-y-1">
                  <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                    Registered Name
                  </label>
                  <input
                    type="text"
                    readOnly
                    className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white opacity-70"
                    value={user.name}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    readOnly
                    className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white opacity-70"
                    value={user.email}
                  />
                </div>
                <button className="w-full rounded-xl border border-neutral-800 bg-transparent py-3.5 text-sm font-bold tracking-wide text-neutral-300 transition-all hover:bg-neutral-900 active:scale-95 cursor-not-allowed opacity-50">
                  Edit Profile (Coming Soon)
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
