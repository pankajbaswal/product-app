import { NextResponse } from "next/server";
import Product from "@/models/products";
import connectDB from "@/config/db";

export async function POST(req: Request) {
  await connectDB();
  console.log(req);
  const { name, description, quantity, review } = await req.json();
  const product = await Product.create({name , description , quantity ,review});
  return NextResponse.json(product, { status: 201 });
}


export async function GET() {
  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 });
  return NextResponse.json(products);
}
