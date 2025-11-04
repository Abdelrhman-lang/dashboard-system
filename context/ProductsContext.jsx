"use client";
import axios from "axios";
import { createContext, useState } from "react";
import Swal from "sweetalert2";

// create context
export const ProductsContext = createContext();

export default function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(null);
  const [highStockProducts, setHightStockProducts] = useState([]);
  const [totalHighStockProducts, setTotalHightStockProducts] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [totalLowStockProducts, setTotalLowStockProducts] = useState(null);
  const [outOfStockProducts, setOutOfStockProducts] = useState([]);
  const [totalOutOfStockProducts, setTotalOutOfStockProducts] = useState(null);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const totalPrice = products?.reduce(
    (acc, item) => acc + Number(item.price) * item.quantity,
    0
  );
  const fetchProducts = async () => {
    try {
      const res = await axios.get("/api/get-all-products");
      if (res.status === 200) {
        setProducts(res.data);
        setTotalProducts(res.data.length);
        setHightStockProducts(res.data.filter((p) => p.quantity > p.lowStock));
        setTotalHightStockProducts(
          res.data.filter((p) => p.quantity > p.lowStock).length
        );
        setOutOfStockProducts(res.data.filter((p) => p.quantity === 0));
      }
      setTotalOutOfStockProducts(
        res.data.filter((p) => p.quantity === 0).length
      );
    } catch (err) {
      console.log("Can not fetching Products", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLowStockProducts = async () => {
    try {
      const res = await axios.get("/api/get-lowstock-products");
      if (res.status === 200) {
        setLowStockProducts(res.data);
        setTotalLowStockProducts(res.data.length);
      }
    } catch (err) {
      console.log("Can not Fetching Products", err);
    } finally {
      setLoading(false);
    }
  };
  const fetchRecentProducts = async () => {
    try {
      const res = await axios.get("/api/get-recent-products");
      if (res.status === 200) {
        setRecentProducts(res.data);
      }
    } catch (err) {
      console.log("Can not Fetching Recent Products", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const res = await axios.delete(
        `/api/delete-product?productId=${productId}`
      );
      if (res.status === 200) {
        Swal.fire({
          title: "Deleted!",
          text: "Product deleted successfully!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        setProducts((prev) => prev.filter((p) => p.id !== productId));
      }
    } catch (err) {
      console.error("Cannot Delete this Product", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };
  return (
    <ProductsContext.Provider
      value={{
        products,
        fetchProducts,
        totalProducts,
        lowStockProducts,
        totalLowStockProducts,
        fetchLowStockProducts,
        fetchRecentProducts,
        recentProducts,
        totalPrice,
        highStockProducts,
        totalHighStockProducts,
        outOfStockProducts,
        totalOutOfStockProducts,
        loading,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
