import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import POSPage from "./pages/POSPage";
import InvoicesPage from "./pages/InvoicesPage";
import { ProductProvider } from "./context/ProductContext";
import { CartProvider } from "./context/CartContext";

import LoadingScreen from "./components/LoadingScreen";
import { useProducts } from "./context/ProductContext";
import { useCart } from "./context/CartContext";

function AppContent() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const { loading: productsLoading } = useProducts();
  const { loading: cartLoading } = useCart();

  if (productsLoading || cartLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex h-screen bg-orange-50 font-sans overflow-hidden">
      <Sidebar
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative w-full">
        <div className="md:hidden bg-white border-b border-stone-100 p-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSideMenuOpen(true)}
              className="p-2 -ml-2 rounded-full hover:bg-stone-100 text-stone-600"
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-stone-900">POS System</h1>
          </div>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <Routes>
            <Route path="/" element={<POSPage />} />
            <Route path="/invoices" element={<InvoicesPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
