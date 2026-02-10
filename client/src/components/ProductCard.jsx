import React, { useState } from "react";

const ProductCard = ({ product, onAddToCart, onUpdateProduct }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProduct, setEditedProduct] = useState({ ...product });

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(product.price);

  const handleSave = () => {
    onUpdateProduct(editedProduct);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProduct({ ...product });
    setIsEditing(false);
  };

  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await onAddToCart(product);
    } catch (error) {
      console.error("Failed to add to cart");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-100 flex flex-col relative group transform hover:-translate-y-1">
      {!isEditing && (
        <button
          onClick={() => setIsEditing(true)}
          className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-stone-500 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 shadow-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
      )}

      <div className="h-48 overflow-hidden relative group bg-stone-100">
        {isEditing ? (
          <div className="w-full h-full bg-stone-100 flex items-center justify-center p-4">
            <input
              type="text"
              className="w-full p-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
              placeholder="Image URL"
              value={editedProduct.image_url}
              onChange={(e) =>
                setEditedProduct({
                  ...editedProduct,
                  image_url: e.target.value,
                })
              }
            />
          </div>
        ) : (
          <img
            src={product.image_url || "https://via.placeholder.com/300"}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        {isEditing ? (
          <div className="flex flex-col gap-2 mb-2">
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-stone-300 p-2 rounded-lg text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
              value={editedProduct.name}
              onChange={(e) =>
                setEditedProduct({ ...editedProduct, name: e.target.value })
              }
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Price"
                className="w-full border border-stone-300 p-2 rounded-lg text-sm text-rose-600 font-bold focus:outline-none focus:ring-2 focus:ring-rose-500"
                value={editedProduct.price}
                onChange={(e) =>
                  setEditedProduct({ ...editedProduct, price: e.target.value })
                }
              />
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-rose-500 text-white text-xs px-3 py-2 rounded-lg hover:bg-rose-600 font-bold transition"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-stone-200 text-stone-700 text-xs px-3 py-2 rounded-lg hover:bg-stone-300 font-bold transition"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="text-lg font-bold text-stone-800 mb-1 leading-tight">
              {product.name}
            </h3>
            <div className="flex justify-between items-center mb-4">
              <p className="text-rose-600 font-bold text-lg">
                {formattedPrice}
              </p>
            </div>
          </>
        )}

        {!isEditing && (
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`mt-auto w-full font-bold py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md
               ${isAdding ? "bg-orange-400 cursor-wait" : "bg-orange-600 hover:bg-orange-700 active:scale-95"} text-white hover:shadow-lg`}
          >
            {isAdding ? (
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
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            )}
            {isAdding ? "Adding..." : "Add to Cart"}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
