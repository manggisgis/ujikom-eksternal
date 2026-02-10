import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import InvoiceModal from "../components/InvoiceModal";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

function POSPage() {
  const {
    products,
    loading: productsLoading,
    addProduct,
    updateProduct,
  } = useProducts();
  const { cart, addToCart, updateQuantity, removeFromCart, checkout } =
    useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image_url: "",
  });
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [products, searchQuery]);

  const handleCheckout = async (transactionData) => {
    setIsCheckingOut(true);
    try {
      const result = await checkout(transactionData);
      setInvoiceData({
        id: result.transactionId,
        date: new Date().toISOString(),
        items: transactionData.items,
        total_amount: transactionData.total,
      });
      setIsInvoiceOpen(true);
      setIsCartOpen(false);
    } catch (error) {
      alert("Checkout Failed: " + error.message);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsAddingProduct(true);
    try {
      await addProduct(newProduct);
      setIsAddModalOpen(false);
      setNewProduct({ name: "", price: "", image_url: "" });
    } catch (error) {
      alert("Failed to add product");
    } finally {
      setIsAddingProduct(false);
    }
  };

  const handleUpdateProduct = async (updatedProduct) => {
    try {
      await updateProduct(updatedProduct);
    } catch (error) {
      alert("Failed to update product");
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-full font-sans overflow-hidden relative">
      <div className="w-full md:w-2/3 p-4 md:p-6 flex flex-col h-full overflow-hidden relative z-0">
        <header className="md:hidden mb-4 space-y-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white shadow-sm text-stone-700 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg
              className="w-5 h-5 text-stone-400 absolute left-3 top-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </header>

        <header className="hidden md:flex mb-6 justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
              POS System
            </h1>
            <p className="text-stone-500">Discover your favorite products</p>
          </div>
          <div className="flex gap-3 items-center">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition duration-300 transform active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Add Product</span>
            </button>
            <div className="relative w-72">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white shadow-sm text-stone-700 transition-all font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg
                className="w-5 h-5 text-stone-400 absolute left-3 top-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto pr-1 pb-24 md:pb-6 scrollbar-thin scrollbar-thumb-stone-300 hover:scrollbar-thumb-stone-400">
          {productsLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-rose-100 border-t-rose-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onUpdateProduct={handleUpdateProduct}
                />
              ))}
              {filteredProducts.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center text-stone-400 py-16 opacity-70">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <p className="text-lg font-medium">No products found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => setIsCartOpen(!isCartOpen)}
        className="md:hidden fixed bottom-6 right-6 z-40 bg-orange-600 text-white p-4 rounded-full shadow-lg hover:bg-orange-700 transition-transform active:scale-95 flex items-center justify-center transform hover:-translate-y-1"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-stone-50">
            {cart.length}
          </span>
        )}
      </button>

      {isCartOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        ></div>
      )}

      <div
        className={`
        fixed md:static inset-y-0 right-0 w-full md:w-1/3 max-w-xs sm:max-w-sm md:max-w-none bg-white md:border-l border-stone-200 
        flex flex-col h-full shadow-2xl md:shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isCartOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
      `}
      >
        <div className="p-5 md:p-6 bg-stone-50 border-b border-stone-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-stone-900">Current Order</h2>
            <p className="text-stone-500 text-sm font-medium">
              {cart.length} items
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="md:hidden bg-white p-2 rounded-full shadow-sm text-stone-500 hover:text-stone-800 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-stone-300">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-300 px-8 text-center">
              <div className="bg-stone-50 p-6 rounded-full mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-stone-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <p className="font-medium text-lg text-stone-400">
                Your cart is empty
              </p>
              <p className="text-sm mt-1">Add items to get started</p>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
              />
            ))
          )}
        </div>

        <div className="p-5 md:p-6 bg-white border-t border-dashed border-stone-200 shadow-[0_-5px_15px_rgba(0,0,0,0.02)] z-10">
          <CartSummary
            cartItems={cart}
            onCheckout={handleCheckout}
            isCheckingOut={isCheckingOut}
          />
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-sm md:w-96 shadow-2xl border border-stone-100 transform transition-all scale-100">
            <h2 className="text-2xl font-bold mb-4 text-stone-900 tracking-tight">
              Add New Product
            </h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-stone-700 text-sm font-bold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full border border-stone-300 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-stone-50"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="flex gap-4">
                <div className="w-full">
                  <label className="block text-stone-700 text-sm font-bold mb-2">
                    Price
                  </label>
                  <input
                    type="number"
                    className="w-full border border-stone-300 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-stone-50"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-stone-700 text-sm font-bold mb-2">
                  Image URL
                </label>
                <input
                  type="text"
                  className="w-full border border-stone-300 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 bg-stone-50"
                  value={newProduct.image_url}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image_url: e.target.value })
                  }
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  disabled={isAddingProduct}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-2.5 px-5 rounded-xl transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAddingProduct}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-5 rounded-xl transition duration-200 shadow-md flex items-center gap-2 disabled:bg-orange-400 disabled:cursor-wait"
                >
                  {isAddingProduct && (
                    <svg
                      className="animate-spin h-4 w-4 text-white"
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
                  )}
                  {isAddingProduct ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <InvoiceModal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        transaction={invoiceData}
      />
    </div>
  );
}

export default POSPage;
