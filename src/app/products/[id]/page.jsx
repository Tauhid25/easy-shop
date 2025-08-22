
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import Image from "next/image";

export default async function ProductDetails({ params }) {
  const productCollection = dbConnect(collectionNamesObj.productCollection);
  const products = await productCollection.find({}).toArray();
  const product = products.find((p) => p._id.toString() === params.id);

  if (!product) {
    return (
      <p className="text-center mt-20 text-2xl font-semibold text-red-500">
        Product not found ❌
      </p>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 px-4 md:px-8 lg:px-16 py-16 min-h-screen">
      <div className="bg-white rounded-2xl shadow-xl container mx-auto p-6 md:p-12">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Product Image */}
          <div className="flex-1">
            <Image
              src={product.img}
              width={500}
              height={500}
              alt={product.name}
              className="rounded-2xl shadow-md hover:scale-105 transform transition duration-300"
            />
          </div>

          {/* Product Details */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-gray-600 text-base md:text-lg mb-4 leading-relaxed">
              {product.description}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-indigo-600 mb-6">
             Price :  ${product.price}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn btn-primary w-full sm:w-auto px-6 py-3 rounded-xl text-lg shadow-md hover:shadow-lg transition">
                🛒 Add to Cart
              </button>
              <button className="btn btn-outline w-full sm:w-auto px-6 py-3 rounded-xl text-lg">
                ❤️ Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

