import { TrendingDown, TrendingUp } from "lucide-react";
import { ClipLoader } from "react-spinners";
export default function GeneralInfo({
  totalLowStockProducts,
  totalPrice,
  totalProducts,
  loading,
}) {
  return (
    <div className="bg-white shadow-xl rounded-lg border-gray-300 p-6">
      <h1 className="text-purple-700 text-2xl p-3 mb-4">General Info</h1>
      {loading ? (
        <div className="flex items-center justify-center">
          <ClipLoader color="#9333ea" size={100} />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 p-4 border border-gray-300">
          <div className="flex flex-col items-center justify-center gap-2">
            <h2 className="text-purple-500 text-3xl font-bold">
              {totalProducts}
            </h2>
            <span>Total Products</span>
            <TrendingUp className="text-purple-500" />
          </div>
          <div className="flex flex-col items-center justify-center gap-2 border-t border-b xl:border-r xl:border-l xl:border-t-0 xl:border-b-0 p-5">
            <h2 className="text-purple-500 text-3xl font-bold">
              ${totalPrice.toFixed(0)}
            </h2>
            <span>Total Value</span>
            <TrendingUp className="text-purple-500" />
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <h2 className="text-purple-500 text-3xl font-bold">
              {totalLowStockProducts}
            </h2>
            <span>Low Stock</span>
            <TrendingDown className="text-red-500" />
          </div>
        </div>
      )}
    </div>
  );
}
