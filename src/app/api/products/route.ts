import { NextResponse } from "next/server";
import Product from "@/models/Products";
import connectDB from "@/config/db";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { name, description, quantity, review } = await req.json();

    if (!name || !description || quantity === undefined) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const product = await Product.create({
      name,
      description,
      quantity,
      review,
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error("❌ Error creating product:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json(products);
  } catch (error: any) {
    console.error("❌ Error fetching products:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
