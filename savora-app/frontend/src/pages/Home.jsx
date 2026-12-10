// File path: frontend/src/pages/Home.jsx
import { Link } from "react-router-dom";

export default function Home() {
  // Check if a user is already logged in so we can change the top-right button
  const user = JSON.parse(localStorage.getItem("savora_user") || "null");

  return (
    <div className="relative min-h-screen bg-zinc-950 text-neutral-200 selection:bg-amber-500 selection:text-black">
      {/* Cinematic Background Image with Dark Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/60 to-zinc-950" />

      {/* Transparent Navigation */}
      <nav className="relative z-10 px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="text-2xl font-black tracking-widest text-amber-500 uppercase">
            Savora
          </span>
          <div className="flex items-center gap-6">
            <Link
              to="/menu"
              className="hidden text-sm font-semibold tracking-widest text-neutral-300 uppercase transition-colors hover:text-amber-500 md:block"
            >
              The Menu
            </Link>
            <Link
              to="/reserve"
              className="hidden text-sm font-semibold tracking-widest text-neutral-300 uppercase transition-colors hover:text-amber-500 md:block"
            >
              Reservations
            </Link>

            {/* Dynamic Auth Button */}
            {user ? (
              <Link
                to="/profile"
                className="rounded-full bg-zinc-900/80 px-6 py-2.5 text-sm font-bold tracking-widest text-white backdrop-blur-md transition-all hover:bg-amber-500 hover:text-black uppercase border border-neutral-800"
              >
                My Profile
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-full bg-amber-500 px-6 py-2.5 text-sm font-bold tracking-widest text-black shadow-[0_4px_20px_rgba(245,158,11,0.2)] transition-all hover:bg-amber-400 hover:scale-105 uppercase"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <main
        className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center px-6 text-center"
        style={{ minHeight: "calc(100vh - 100px)" }}
      >
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-500 uppercase backdrop-blur-sm">
            <span>✦</span> A New Era of Gastronomy <span>✦</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl leading-tight">
            Taste the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">
              Extraordinary
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base text-neutral-400 md:text-lg leading-relaxed">
            Experience a symphony of bold flavors, meticulously crafted dishes,
            and an atmosphere designed for the unforgettable. Welcome to Savora.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Link
              to="/reserve"
              className="w-full rounded-full bg-amber-500 px-8 py-4 text-sm font-black tracking-widest text-black shadow-[0_4px_20px_rgba(245,158,11,0.25)] transition-all hover:bg-amber-400 active:scale-95 sm:w-auto uppercase"
            >
              Book a Table
            </Link>
            <Link
              to="/menu"
              className="w-full rounded-full border border-neutral-700 bg-zinc-950/50 px-8 py-4 text-sm font-bold tracking-widest text-white backdrop-blur-md transition-all hover:border-amber-500 hover:bg-zinc-900 active:scale-95 sm:w-auto uppercase"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
