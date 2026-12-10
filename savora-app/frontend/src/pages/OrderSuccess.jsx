// File path: frontend/src/pages/OrderSuccess.jsx
import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-zinc-950 px-6 text-neutral-200">
      <div className="flex w-full max-w-md flex-col items-center text-center rounded-2xl border border-neutral-900 bg-zinc-900 p-10 shadow-2xl">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <svg
            className="h-10 w-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="mb-2 text-3xl font-extrabold text-white">
          Order Confirmed!
        </h1>
        <p className="mb-8 text-sm text-neutral-400 leading-relaxed">
          The Savora kitchen has received your order and our chefs are preparing
          your culinary experience right now.
        </p>

        <Link
          to="/menu"
          className="w-full rounded-xl bg-amber-500 py-3.5 text-sm font-bold tracking-wide text-black transition-all hover:bg-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.15)] active:scale-95"
        >
          Order More Food
        </Link>
      </div>
    </div>
  );
}
