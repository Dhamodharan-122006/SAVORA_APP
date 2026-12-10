import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } =
    useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    const user = JSON.parse(localStorage.getItem("savora_user"));
    const finalTotal = (cartTotal * 1.05).toFixed(2); // Including 5% tax

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders/checkout",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            cartItems: cart,
            totalAmount: finalTotal,
          }),
        },
      );

      if (response.ok) {
        clearCart(); // Empty the React Context cart
        navigate("/success"); // Send them to the success screen!
      }
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setIsProcessing(false);
    }
  };
  // ... return (...)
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
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-widest text-amber-500 uppercase">
              Savora
            </span>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Your <span className="text-amber-500">Cart</span>
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-900 bg-zinc-900 py-20 text-center">
            <div className="mb-4 h-16 w-16 opacity-50 grayscale text-6xl">
              🍽️
            </div>
            <h2 className="text-xl font-bold text-white">Your cart is empty</h2>
            <p className="mt-2 text-sm text-neutral-400">
              Looks like you haven't added any culinary delights yet.
            </p>
            <Link
              to="/menu"
              className="mt-6 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition-all hover:bg-amber-400"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-neutral-900 bg-zinc-900 p-4 sm:p-6"
                >
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover bg-neutral-800"
                  />

                  <div className="flex flex-1 flex-col justify-center">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-white">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs font-semibold text-red-500 hover:text-red-400 uppercase tracking-wide"
                      >
                        Remove
                      </button>
                    </div>
                    <span className="text-sm font-black text-amber-500">
                      ₹{item.price}
                    </span>

                    {/* Quantity Controls */}
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-4 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-white hover:bg-neutral-700 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="h-fit rounded-2xl border border-neutral-900 bg-zinc-900 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Taxes (5%)</span>
                  <span className="text-white">
                    ₹{(cartTotal * 0.05).toFixed(2)}
                  </span>
                </div>

                <div className="my-4 border-t border-neutral-800" />

                <div className="flex justify-between text-lg font-black">
                  <span className="text-white">Total</span>
                  <span className="text-amber-500">
                    ₹{(cartTotal * 1.05).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="mt-8 w-full rounded-xl bg-amber-500 py-4 text-sm font-bold tracking-wide text-black transition-all hover:bg-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.15)] active:scale-95 disabled:opacity-50"
              >
                {isProcessing ? "Processing..." : "Proceed to Checkout"}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
