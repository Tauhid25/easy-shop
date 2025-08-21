import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import Image from "next/image";

export default async function ProductDetails({ params }) {
  const productCollection = dbConnect(collectionNamesObj.productCollection);
  const products = await productCollection.find({}).toArray();
  const product = products.find((p) => p._id.toString() === params.id);

  if (!product) {
    return <p className="text-center mt-10">Product not found.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Image src={product.img} width={500} height={500} alt={product.name} className="mb-4" />
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-600 mb-2">{product.description}</p>
      <p className="text-xl font-semibold mb-4">${product.price}</p>
      <button className="btn btn-primary">Add to Cart</button>
    </div>
  );
}
