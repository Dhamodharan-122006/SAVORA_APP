// File path: frontend/src/pages/Menu.jsx
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; // <-- Import the Cart brain

export default function Menu() {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pull functions and data directly from our context
  const { addToCart, cartCount } = useCart();

  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");

  useEffect(() => {
    if (!user.name) {
      navigate("/login");
      return;
    }

    const fetchMenu = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/menu");
        const data = await response.json();
        setMenuItems(data);
      } catch (error) {
        console.error("Failed to load menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [navigate, user.name]);

  const handleLogout = () => {
    localStorage.removeItem("savora_token");
    localStorage.removeItem("savora_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-xl font-bold tracking-widest text-amber-500 uppercase">
              Savora
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden text-sm text-neutral-400 sm:block">
              Welcome back,{" "}
              <span className="font-semibold text-white">{user.name}</span>
            </span>

            {/* New Live Cart Counter Link */}
            <Link
              to="/cart"
              className="relative text-sm font-semibold uppercase tracking-wider text-amber-500 transition-colors hover:text-amber-400"
            >
              Your Cart
              {cartCount > 0 && (
                <span className="ml-2 rounded-full bg-amber-500 px-2 py-0.5 text-xs text-black">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={handleLogout}
              className="text-xs font-semibold uppercase tracking-wider text-neutral-500 transition-colors hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-12 space-y-2 text-center sm:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Our Signature <span className="text-amber-500">Menu</span>
          </h1>
          <p className="text-sm text-neutral-400 max-w-2xl">
            Discover a world of exquisite flavors crafted by master chefs.
          </p>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-800 border-t-amber-500" />
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-900 bg-zinc-900 transition-all hover:border-neutral-800 hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-800">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-white">
                      {item.name}
                    </h3>
                    <span className="text-lg font-black text-amber-500">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Wired up onClick Event */}
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-6 w-full rounded-xl bg-neutral-800 py-3 text-sm font-bold tracking-wide text-white transition-all hover:bg-amber-500 hover:text-black active:scale-95"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
