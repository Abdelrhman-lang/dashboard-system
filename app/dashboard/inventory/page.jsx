"use client";

import { ProductsContext } from "@/context/ProductsContext";
import { useContext, useEffect } from "react";
import InventoryTable from "./InventoryTable";
import { ClipLoader } from "react-spinners";

export default function page() {
  const { products, fetchProducts, loading } = useContext(ProductsContext);
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <section className="bg-gray-50 min-h-screen">
      <div className="xl:ml-10 p-6">
        <h1 className="font-bold text-2xl mb-2">Manage your inventory 👋</h1>
        <p className="text-gray-600 mb-8">
          Here you can add, update and delete your products
        </p>

        {loading ? (
          <div className="flex items-center justify-center min-h-screen">
            <ClipLoader color="#9333ea" size={100} />
          </div>
        ) : (
          <InventoryTable products={products} />
        )}
      </div>
    </section>
  );
}
