"use client";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";

export default function page() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    lowStock: "",
  });
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/add-product", {
        userId: user?.id,
        title: form.title,
        description: form.description,
        category: form.category,
        price: Number(form.price),
        quantity: Number(form.quantity),
        lowStock: Number(form.lowStock),
      });
      if (res.status === 200) {
        Swal.fire({
          title: "Added!",
          text: "Product Added successfully!",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
        setForm({
          title: "",
          description: "",
          category: "",
          price: "",
          quantity: "",
          lowStock: "",
        });
      }
    } catch (err) {
      console.error("Cannot Adding Product", err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full  p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-purple-700">
        Add New Product 🛒
      </h1>
      <div className="">
        <form
          className="bg-white shadow-md rounded-lg p-6 w-full space-y-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="w-full border rounded px-4 py-2"
          />
          <input
            type="text"
            name="description"
            placeholder="Product description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            className="w-full border rounded px-4 py-2"
          />
          <input
            type="text"
            name="category"
            placeholder="Product Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
            className="w-full border rounded px-4 py-2"
          />

          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            className="w-full border rounded px-4 py-2"
          />

          <input
            type="number"
            name="quantity"
            placeholder="Product Quantity"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            required
            className="w-full border rounded px-4 py-2"
          />

          <input
            type="number"
            name="lowStock"
            placeholder="Product Low Stock "
            value={form.lowStock}
            onChange={(e) => setForm({ ...form, lowStock: e.target.value })}
            className="w-full border rounded px-4 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition cursor-pointer"
          >
            {loading ? "Adding...." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
