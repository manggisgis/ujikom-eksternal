import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add Product
  const addProduct = async (newProduct) => {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/products",
        newProduct,
      );
      setProducts((prev) => [...prev, response.data]);
      return response.data;
    } catch (error) {
      console.error("Error adding product:", error);
      throw error;
    }
  };

  // Update Product
  const updateProduct = async (updatedProduct) => {
    try {
      await axios.put(
        `http://localhost:3000/api/products/${updatedProduct.id}`,
        updatedProduct,
      );
      setProducts((prev) =>
        prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
      );
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  };

  return (
    <ProductContext.Provider
      value={{ products, loading, addProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};
