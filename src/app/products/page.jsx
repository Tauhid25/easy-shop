import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import Link from "next/link";

export default async function ProductsPage() {
  const productCollection = dbConnect(collectionNamesObj.productCollection);
  const products = await productCollection.find({}).toArray();
  return (
    <div className="bg-gray-100 container mx-auto px-4 md:px-8 lg:px-16 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="card bg-white shadow-md p-4">
            <h2 className="card-title">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="font-semibold mt-2">Price :  ${product.price}</p>
            <div className="card-actions justify-end mt-4">
              <Link href={`/products/${product._id}`}>
                <button className="btn bg-pink-500">Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
