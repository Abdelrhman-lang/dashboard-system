import { db } from "@/config/db";
import { Products } from "@/config/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await db.select().from(Products);
    return NextResponse.json(products);
  } catch (err) {
    console.log("Error Fetching Products", err);
    return NextResponse.json(
      { error: "Faild to Fetch Products" },
      { status: 500 }
    );
  }
}
