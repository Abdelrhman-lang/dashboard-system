import { db } from "@/config/db";
import { Products } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PUT(req) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json(
        { error: "Missing product id" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { title, description, category, price, quantity, lowStock } = body;

    // تحقق إن القيم موجودة
    if (
      !title ||
      !description ||
      !category ||
      !price ||
      !quantity ||
      !lowStock
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const updatedProduct = await db
      .update(Products)
      .set({
        title,
        description,
        category,
        price: Number(price),
        quantity: Number(quantity),
        lowStock: Number(lowStock),
      })
      .where(eq(Products.id, Number(productId)))
      .returning();

    return NextResponse.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    console.error("Error updating product", err);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}
