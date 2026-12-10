import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateAccount() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSuccess(data.message);
      localStorage.setItem("savora_token", data.token);
      localStorage.setItem("savora_user", JSON.stringify(data.user));

      setTimeout(() => {
        navigate("/menu");
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-stretch justify-center bg-zinc-950 text-neutral-200">
      <div className="relative hidden w-1/2 flex-col justify-between bg-neutral-900 p-12 md:flex bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-950/40 via-zinc-900 to-black">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-xl font-bold tracking-widest text-amber-500 uppercase">
            Savora
          </span>
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-white leading-tight">
            BEYOND <br />
            <span className="text-amber-500">BOUNDARIES</span>
          </h1>
          <p className="max-w-md text-neutral-400 text-sm leading-relaxed">
            Experience premium fine dining management, interactive table
            reservations, and rapid menu ordering personalized flawlessly to
            your taste.
          </p>
        </div>
        <p className="text-xs text-neutral-600">
          © 2026 Savora Systems. All rights reserved.
        </p>
      </div>

      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 md:w-1/2 lg:px-20 bg-zinc-950">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="flex flex-col items-center text-center md:hidden">
            <h1 className="text-3xl font-black tracking-widest text-amber-500 uppercase">
              SAVORA
            </h1>
            <p className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
              Beyond Boundaries
            </p>
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Create Account
            </h2>
            <p className="text-sm text-neutral-400">
              Sign up below to discover exceptional culinary moments.
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-neutral-800 bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-neutral-800 hover:border-neutral-700 active:scale-98"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.99 5.99 0 0 1 8 12.527a5.99 5.99 0 0 1 5.991-5.991c1.54 0 2.943.583 4.01 1.543l3.154-3.154C19.23 3.103 16.784 2 13.991 2 8.164 2 3.428 6.736 3.428 12.563c0 5.827 4.736 10.563 10.563 10.563 5.753 0 10.457-4.148 10.457-10.563 0-.756-.086-1.486-.247-2.277H12.24Z"
              />
            </svg>
            <span>Grow with Google</span>
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="w-full border-t border-neutral-900" />
            <span className="absolute bg-zinc-950 px-3 text-xs uppercase tracking-widest text-neutral-600">
              Or with email
            </span>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="rounded-xl bg-red-950/50 border border-red-900/60 p-4 text-xs font-medium text-red-400">
                ⚠️ {error}
              </div>
            )}
            {success && (
              <div className="rounded-xl bg-emerald-950/50 border border-emerald-900/60 p-4 text-xs font-medium text-emerald-400">
                ✓ {success}
              </div>
            )}

            <div className="space-y-1">
              <label
                className="text-xs font-semibold tracking-wider text-neutral-400 uppercase"
                htmlFor="name"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/10"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1">
              <label
                className="text-xs font-semibold tracking-wider text-neutral-400 uppercase"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/10"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1">
              <label
                className="text-xs font-semibold tracking-wider text-neutral-400 uppercase"
                htmlFor="password"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/10"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-1">
              <label
                className="text-xs font-semibold tracking-wider text-neutral-400 uppercase"
                htmlFor="confirmPassword"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                className="w-full rounded-xl border border-neutral-900 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/10"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-amber-500 py-3.5 text-sm font-bold tracking-wide text-black transition-all hover:bg-amber-400 disabled:opacity-50 cursor-pointer shadow-[0_4px_20px_rgba(245,158,11,0.15)]"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-amber-500 transition-all hover:text-amber-400 hover:underline"
            >
              Welcome Back!!
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
