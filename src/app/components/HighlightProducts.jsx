import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa6";
export default async function HighlightProducts() {
  // const res = await fetch("/services.json");
  const productCollection = dbConnect(collectionNamesObj.productCollection);
  const products = await productCollection.find({}).toArray();
  return (
    <div className="bg-gray-100 px-4 md:px-8 lg:px-16 py-16">
      <h1 className="text-2xl md:text-3xl font-bold text-center">New Collections</h1>
      <p className=" text-center py-4">Explore our latest collection, where comfort meets fashion in every outfit.</p>
      <div className="grid grid-cols-12 gap-4 container mx-auto">
        {products.map((item) => {
          return (
            <div
              className="bg-white col-span-12 md:col-span-6 lg:col-span-3 p-4 h-full rounded-lg"
              key={item._id}
            >
              <figure className="w-full h-24 md:h-48 lg:h-80 flex justify-center items-center">
                <Image
                  className="w-full h-full object-fit"
                  src={item.img}
                  width={314}
                  height={108}
                  alt={item?.name}
                />
              </figure>
              <div className="flex justify-between items-center mt-4">
                <div>
                  <h2 className="font-bold text-xl pb-2">{item?.name}</h2>
                  <p className="font-bold text-xl text-orange-500">
                    Price : ${item.price}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/products/${item._id}`}
                    className="text-orange-500"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
