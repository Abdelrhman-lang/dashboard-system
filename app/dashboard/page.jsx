"use client";
import { ProductsContext } from "@/context/ProductsContext";

import { useContext, useEffect, useMemo } from "react";
import GeneralInfo from "../(component)/general-info/GeneralInfo";
import StockLevel from "../(component)/stock-level/StockLevel";
import { ArrivelChart } from "../(component)/arrivel-chart/ArrivelChart";
import StockPercentage from "../(component)/stock-percentage/StockPercentage";

export default function page() {
  const {
    fetchProducts,
    totalProducts,
    fetchLowStockProducts,
    fetchRecentProducts,
    totalPrice,
    totalLowStockProducts,
    recentProducts,
    totalHighStockProducts,
    totalOutOfStockProducts,
    loading,
  } = useContext(ProductsContext);

  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    fetchLowStockProducts();
  }, []);
  useEffect(() => {
    fetchRecentProducts();
  }, []);

  const hightStockProductsPercentage = useMemo(() => {
    if (!totalProducts) return 0;
    return Math.round((totalHighStockProducts / totalProducts) * 100);
  }, [totalHighStockProducts, totalProducts]);
  const lowStockProductsPercentage = useMemo(() => {
    if (!totalProducts) return 0;
    return Math.round((totalLowStockProducts / totalProducts) * 100);
  }, [totalLowStockProducts, totalProducts]);
  const outOfStockProductsPercentage = useMemo(() => {
    if (!totalProducts) return 0;
    return Math.round((totalOutOfStockProducts / totalProducts) * 100);
  }, [totalOutOfStockProducts, totalProducts]);
  return (
    <section className="xl:ml-10 p-6 ">
      <h1 className="text-2xl font-bold">Welcome to your Dashboard 👋</h1>
      <p className="text-gray-600 mb-8">
        Here is an overview of your inventory
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
        <GeneralInfo
          totalLowStockProducts={totalLowStockProducts}
          totalPrice={totalPrice}
          totalProducts={totalProducts}
          loading={loading}
        />
        <div className="bg-white shadow-xl rounded-lg border-gray-300 p-6">
          <h3 className="text-purple-700 text-2xl p-3 mb-4">Weekly Arrivel</h3>
          <ArrivelChart />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <StockLevel recentProducts={recentProducts} loading={loading} />
        <StockPercentage
          hightStockProductsPercentage={hightStockProductsPercentage}
          lowStockProductsPercentage={lowStockProductsPercentage}
          outOfStockProductsPercentage={outOfStockProductsPercentage}
          totalHighStockProducts={totalHighStockProducts}
          totalLowStockProducts={totalLowStockProducts}
          totalOutOfStockProducts={totalOutOfStockProducts}
          loading={loading}
        />
      </div>
    </section>
  );
}
