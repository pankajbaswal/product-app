import Image from "next/image";
import AddProductPage from "./add-Product/AddProductPage";
import ProductsShow from "./product/ProductsShow";

export default function Home() {
  return (
    <>
      <AddProductPage/>
      <ProductsShow/>
    </>
  );
}
