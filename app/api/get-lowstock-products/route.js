import { db } from "@/config/db";
import { Products } from "@/config/schema";
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await db
      .select()
      .from(Products)
      .where(sql`${Products.quantity} <= ${Products.lowStock}`);

    return NextResponse.json(result);
  } catch (err) {
    console.log("Error Fetching Lowstock Products", err);
    return NextResponse.json(
      { error: "Faild to Fetch Lowstock Products" },
      { status: 500 }
    );
  }
}
