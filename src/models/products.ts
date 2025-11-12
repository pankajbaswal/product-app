import mongoose, { Schema, Document, models } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  quantity: number;
  review: string;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    quantity: { type: Number, required: true },
    review: { type: String, default: "" },
  },
  { timestamps: true }
);

const Product =
  models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
