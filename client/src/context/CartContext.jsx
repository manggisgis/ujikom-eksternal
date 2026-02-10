import { createContext, useContext, useReducer, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const initialState = {
  cart: [],
  loading: true,
  error: null,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "SET_CART":
      return { ...state, cart: action.payload, loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Fetch Cart
  const fetchCart = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await axios.get("http://localhost:3000/api/cart");
      dispatch({ type: "SET_CART", payload: response.data });
    } catch (error) {
      console.error("Error fetching cart:", error);
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Actions
  const addToCart = async (product) => {
    try {
      const response = await axios.post("http://localhost:3000/api/cart", {
        product_id: product.id,
        quantity: 1,
      });
      await fetchCart(); // Sync with backend
      return response;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    try {
      await axios.put(`http://localhost:3000/api/cart/${id}`, {
        quantity: newQuantity,
      });
      await fetchCart();
    } catch (error) {
      console.error("Error updating cart:", error);
      throw error;
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/cart/${id}`);
      await fetchCart();
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  };

  const checkout = async (transactionData) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/transactions/checkout",
        {
          total_amount: transactionData.total,
          items: transactionData.items,
        },
      );
      dispatch({ type: "CLEAR_CART" });
      return response.data;
    } catch (error) {
      console.error("Checkout failed:", error);
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        loading: state.loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
