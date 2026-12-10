// File path: frontend/src/components/Layout.jsx
import { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Get user info to determine which menu to show
  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("savora_token");
    localStorage.removeItem("savora_user");
    navigate("/login");
  };

  const handlePlaceholder = (e, name) => {
    e.preventDefault();
    alert(`The "${name}" feature is coming in the next update!`);
  };

  // 🍽️ THE DINER'S LINKS
  const userLinks = [
    { name: "The Menu", path: "/menu", icon: "🍽️" },
    { name: "Reserve Table", path: "/reserve", icon: "📅" },
    { name: "My Profile & Bookings", path: "/profile", icon: "👤" },
    { name: "Notifications", path: "#", icon: "🔔", isPlaceholder: true },
    { name: "Settings", path: "#", icon: "⚙️", isPlaceholder: true },
    { name: "Help & Support", path: "#", icon: "❓", isPlaceholder: true },
    { name: "About Savora", path: "#", icon: "✨", isPlaceholder: true },
  ];

  // 👨‍🍳 THE ADMIN LINKS
  const adminLinks = [
    { name: "Live Kitchen", path: "/kitchen", icon: "👨‍🍳" },
    { name: "Menu Manager", path: "/admin", icon: "📝" },
  ];

  // Determine which links to render based on the database Role
  const links = user.role === "admin" ? adminLinks : userLinks;

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950 text-neutral-200">
      {/* ========================================== */}
      {/* DESKTOP SIDEBAR */}
      {/* ========================================== */}
      <aside className="hidden w-64 flex-col border-r border-neutral-900 bg-zinc-950 md:flex z-50">
        <div className="flex h-20 items-center justify-center border-b border-neutral-900">
          <span className="text-2xl font-black tracking-widest text-amber-500 uppercase">
            Savora
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {/* User Badge */}
          <div className="mb-8 rounded-xl bg-zinc-900 p-4 border border-neutral-800 text-center">
            <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold mb-1">
              Logged in as
            </p>
            <p className="text-sm font-bold text-white truncate">{user.name}</p>
            <span
              className={`inline-block mt-2 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${user.role === "admin" ? "bg-red-500/10 text-red-500 border border-red-500/20" : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"}`}
            >
              {user.role} badge
            </span>
          </div>

          <p className="px-4 text-[10px] font-bold tracking-widest text-neutral-600 uppercase mb-4">
            Navigation
          </p>

          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) =>
                link.isPlaceholder && handlePlaceholder(e, link.name)
              }
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                location.pathname === link.path
                  ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`}
            >
              <span>{link.icon}</span>
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logout Button fixed at bottom */}
        <div className="border-t border-neutral-900 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm font-bold text-red-500 transition-all hover:bg-red-500 hover:text-white active:scale-95 border border-red-500/20"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* ========================================== */}
      {/* MOBILE HEADER (Hamburger Menu) */}
      {/* ========================================== */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-neutral-900 bg-zinc-950 px-6 md:hidden">
          <span className="text-xl font-black tracking-widest text-amber-500 uppercase">
            Savora
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-2xl text-neutral-400 focus:outline-none"
          >
            {isMobileMenuOpen ? "✖" : "☰"}
          </button>
        </header>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 z-40 bg-zinc-950 border-b border-neutral-900 p-4 md:hidden shadow-2xl">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => {
                  if (link.isPlaceholder) handlePlaceholder(e, link.name);
                  setIsMobileMenuOpen(false);
                }}
                className="block rounded-lg px-4 py-3 text-sm font-semibold text-neutral-400 hover:bg-neutral-900 hover:text-amber-500"
              >
                {link.icon} {link.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="mt-2 block w-full rounded-lg bg-red-500/10 px-4 py-3 text-left text-sm font-bold text-red-500"
            >
              🚪 Logout
            </button>
          </div>
        )}

        {/* ========================================== */}
        {/* MAIN PAGE CONTENT (This is where the magic happens) */}
        {/* ========================================== */}
        <main className="flex-1 overflow-y-auto bg-zinc-950 relative">
          {/* <Outlet /> is a React Router portal. It automatically injects your pages right here! */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
