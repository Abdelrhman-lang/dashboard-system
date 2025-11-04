import { db } from "@/config/db";
import { Products } from "@/config/schema";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { title, price, category, quantity, userId, lowStock, description } =
      body;

    if (
      !title ||
      !price ||
      !category ||
      !quantity ||
      !userId ||
      !lowStock ||
      !description
    ) {
      return NextResponse.json(
        { error: "Missing requierd data" },
        { status: 400 }
      );
    }

    const priceNum = Number(price);
    const quantityNum = Number(quantity);
    const lowStockNum = Number(lowStock);

    const newProduct = await db.insert(Products).values({
      userId,
      title,
      description,
      category,
      price: priceNum,
      quantity: quantityNum,
      lowStock: lowStockNum,
    });
    return NextResponse.json({
      message: "Product added successfully",
      newProduct,
    });
  } catch (err) {
    console.error("Error Adding Product", err);
    return NextResponse.json(
      { error: "Faild to Add Product" },
      { status: 500 }
    );
  }
}
