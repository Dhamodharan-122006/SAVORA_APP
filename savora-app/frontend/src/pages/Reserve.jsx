// File path: frontend/src/pages/Reserve.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Reserve() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Verify user is logged in
  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");

  useEffect(() => {
    if (!user.id) {
      navigate("/login");
    }
  }, [navigate, user.id]);

  const [formData, setFormData] = useState({
    date: "",
    time: "19:00",
    guests: 2,
    specialRequests: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          ...formData,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✨ " + data.message);
        // Clear form after successful booking
        setFormData({
          date: "",
          time: "19:00",
          guests: 2,
          specialRequests: "",
        });
      } else {
        setMessage("⚠️ " + data.error);
      }
    } catch (error) {
      console.error("Booking failed:", error);
      setMessage("⚠️ Failed to connect to the reservation system.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-neutral-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-neutral-900 bg-zinc-950/80 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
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

      <main className="mx-auto max-w-4xl px-6 py-12 md:py-20 flex flex-col md:flex-row gap-12 items-start">
        {/* Left Side: The Ambience Copy */}
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 uppercase tracking-widest">
            VIP Booking
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl leading-tight">
            Reserve Your <br />{" "}
            <span className="text-amber-500">Experience</span>
          </h1>
          <p className="text-neutral-400 leading-relaxed max-w-sm">
            Join us for an unforgettable evening. Secure your table and let our
            master chefs take you on a culinary journey beyond boundaries.
          </p>
          <div className="h-px w-12 bg-neutral-800" />
          <div className="space-y-2 text-sm text-neutral-500">
            <p>📍 124 Culinary Avenue, Haute District</p>
            <p>🕒 Open Daily: 5:00 PM - 11:30 PM</p>
            <p>👔 Dress Code: Smart Elegant</p>
          </div>
        </div>

        {/* Right Side: The Booking Engine Form */}
        <div className="w-full flex-1 rounded-2xl border border-neutral-900 bg-zinc-900 p-8 shadow-2xl">
          {message && (
            <div
              className={`mb-6 rounded-xl border p-4 text-sm font-bold ${message.includes("✨") ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" : "bg-red-500/10 border-red-500/20 text-red-500"}`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleBooking} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/40"
                  value={formData.date}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  Time
                </label>
                <input
                  type="time"
                  name="time"
                  required
                  min="17:00"
                  max="23:00"
                  className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/40"
                  value={formData.time}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Party Size (Guests)
              </label>
              <select
                name="guests"
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/40"
                value={formData.guests}
                onChange={handleInputChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                Special Requests (Optional)
              </label>
              <textarea
                name="specialRequests"
                rows="3"
                className="w-full rounded-xl border border-neutral-950 bg-zinc-950 p-4 text-sm text-white placeholder-neutral-700 outline-none focus:border-amber-500/40 resize-none"
                placeholder="Anniversary, window seating, allergies..."
                value={formData.specialRequests}
                onChange={handleInputChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-amber-500 py-4 text-sm font-bold tracking-wide text-black transition-all hover:bg-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.15)] active:scale-95 disabled:opacity-50"
            >
              {loading ? "Securing Table..." : "Confirm Reservation"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
