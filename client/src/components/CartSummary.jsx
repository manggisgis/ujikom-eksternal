import React from "react";

const CartSummary = ({ cartItems, onCheckout, isCheckingOut }) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const taxRate = 0.11;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 flex flex-col gap-4 mt-auto">
      <h3 className="text-xl font-bold text-stone-800 border-b border-stone-100 pb-2">
        Payment Summary
      </h3>

      <div className="space-y-2 text-stone-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (11%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
      </div>

      <div className="border-t border-stone-100 pt-2 flex justify-between items-center text-lg font-bold text-stone-900">
        <span>Total</span>
        <span className="text-rose-600">{formatCurrency(total)}</span>
      </div>

      <button
        onClick={() => onCheckout({ total, items: cartItems })}
        disabled={cartItems.length === 0 || isCheckingOut}
        className={`w-full py-3 rounded-xl font-bold text-white transition-all duration-300 flex justify-center items-center gap-2 ${
          cartItems.length > 0 && !isCheckingOut
            ? "bg-orange-600 hover:bg-orange-700 shadow-lg hover:shadow-xl"
            : "bg-stone-300 cursor-not-allowed"
        }`}
      >
        {isCheckingOut ? (
          <>
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Processing...
          </>
        ) : cartItems.length > 0 ? (
          "Checkout Now"
        ) : (
          "Cart is Empty"
        )}
      </button>
    </div>
  );
};

export default CartSummary;
