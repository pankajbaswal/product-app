import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  quantity: number;
  review: string;
  createdAt: Date;
  updatedAt: Date;
}

// Mongoose Schema
const ProductSchema: Schema<IProduct> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [0, "Quantity cannot be negative"],
    },
    review: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Export model
const Product = mongoose.model<IProduct>("Product", ProductSchema);
export default Product;
