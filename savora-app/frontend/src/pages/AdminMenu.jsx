// File path: frontend/src/pages/AdminMenu.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AdminMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Mains",
    image_url: "",
  });

  // Fetch all items (including hidden ones) for management
  const fetchInventory = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/menu");
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Failed fetching full inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE: Submit new dish to the backend
  const handleCreateItem = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✨ ${data.message}`);
        setFormData({
          name: "",
          description: "",
          price: "",
          category: "Mains",
          image_url: "",
        }); // Clear form
        fetchInventory(); // Refresh live view
      }
    } catch (error) {
      console.error("Error creating menu item:", error);
    }
  };

  // SOFT DELETE: Toggle item availability
  const toggleVisibility = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/menu/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchInventory(); // Instantly update the UI layout state
      }
    } catch (error) {
      console.error("Visibility toggle failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      {/* Control Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-xl font-bold tracking-widest text-amber-500 uppercase">
            Savora Engine Room
          </span>
          <div className="flex gap-4">
            <Link
              to="/kitchen"
              className="text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-amber-500 transition-colors"
            >
              Kitchen View
            </Link>
            <Link
              to="/menu"
              className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors"
            >
              Public Menu
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-12 space-y-12">
        {/* Section 1: The Creator Engine */}
        <div className="rounded-2xl border border-neutral-900 bg-zinc-900 p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Craft a New <span className="text-amber-500">Dish</span>
            </h1>
            <p className="text-sm text-neutral-400">
              Add an exclusive item directly into the database streams.
            </p>
          </div>

          {message && (
            <div className="mb-6 rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-xs font-medium text-amber-500">
              {message}
            </div>
          )}

          <form
            onSubmit={handleCreateItem}
            className="grid gap-5 md:grid-cols-2"
          >
            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Dish Name
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-neutral-700 outline-none focus:border-amber-500/40"
                placeholder="e.g. Saffron Infused Sea Bass"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Price (INR)
              </label>
              <input
                type="number"
                step="0.01"
                name="price"
                required
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-neutral-700 outline-none focus:border-amber-500/40"
                placeholder="e.g. 2450"
                value={formData.price}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Category
              </label>
              <select
                name="category"
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/40"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="Starters">Starters</option>
                <option value="Mains">Mains</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Image URL
              </label>
              <input
                type="url"
                name="image_url"
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-neutral-700 outline-none focus:border-amber-500/40"
                placeholder="Leave blank for signature stock placeholder"
                value={formData.image_url}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Menu Description
              </label>
              <textarea
                name="description"
                rows="3"
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 p-4 text-sm text-white placeholder-neutral-700 outline-none focus:border-amber-500/40 resize-none"
                placeholder="Elaborate on ingredients, flavor profiles, and sensory details..."
                value={formData.description}
                onChange={handleInputChange}
              />
            </div>

            <button
              type="submit"
              className="md:col-span-2 mt-2 rounded-xl bg-amber-500 py-3.5 text-sm font-bold tracking-wide text-black transition-all hover:bg-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.1)] active:scale-98"
            >
              Inject Item into Live Database
            </button>
          </form>
        </div>

        {/* Section 2: Full Inventory Grid Controls */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-white">
            Live Menu Inventory ({menuItems.length} items)
          </h2>

          {loading ? (
            <div className="flex h-20 items-center justify-center">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-800 border-t-amber-500" />
            </div>
          ) : (
            <div className="space-y-3">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between transition-all ${
                    item.is_available
                      ? "bg-zinc-900 border-neutral-900"
                      : "bg-neutral-950 border-neutral-900/40 opacity-40"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover bg-neutral-800"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white">{item.name}</h3>
                        <span className="rounded bg-neutral-800 px-2 py-0.5 text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-sm font-black text-amber-500">
                        ₹{item.price}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleVisibility(item.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all active:scale-95 ${
                      item.is_available
                        ? "bg-neutral-800 text-neutral-400 hover:bg-red-950/40 hover:text-red-400"
                        : "bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500 hover:text-black"
                    }`}
                  >
                    {item.is_available ? "Hide from Diner" : "Make Active"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
