import React from "react";

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(item.price * item.quantity);

  return (
    <div className="flex items-center gap-4 py-3 border-b border-stone-100 last:border-0 hover:bg-stone-50 px-2 rounded-lg transition-colors">
      <img
        src={item.image_url || "https://via.placeholder.com/100"}
        alt={item.name}
        className="w-16 h-16 rounded-md object-cover border border-stone-200"
      />
      <div className="flex-grow">
        <h4 className="font-medium text-stone-800 text-sm">{item.name}</h4>
        <p className="text-orange-600 font-semibold text-sm">
          {formattedPrice}
        </p>
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center bg-stone-100 rounded-lg overflow-hidden">
          <button
            onClick={() =>
              onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))
            }
            className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
            disabled={item.quantity <= 1}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <span className="w-8 text-center text-sm font-medium">
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-stone-200 text-stone-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="text-xs text-red-500 hover:text-red-700 underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
