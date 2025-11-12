"use client";
import { useEffect, useState } from "react";

interface Product {
  _id: string;
  name: string;
  description: string;
  quantity: number;
  review: string;
}

export default function ProductsShow(){
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to fetch");
        }

        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          throw new Error("Unexpected response format");
        }
      } catch (err: any) {
        setError(err.message);
      }
    }

    fetchProducts();
  }, []);

  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">All Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p._id} className="border p-2 mb-2 rounded">
            <strong>{p.name}</strong> — {p.description} ({p.quantity})
          </li>
        ))}
      </ul>
    </div>
  );
}
