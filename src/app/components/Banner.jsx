"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Style Delivered, Shop Easy",
    desc: "Discover trendy clothes at your fingertips.",
    img: "https://i.ibb.co.com/gLfHhynL/cloth4.jpg",
  },
  {
    id: 2,
    title: "Fashion Made For You",
    desc: "Easy shopping, stylish outfits every day.",
    img: "https://i.ibb.co.com/9HM49Wz5/cloth5.jpg",
  },
  {
    id: 3,
    title: "Trendy Clothes, Easy Shopping",
    desc: "Fashion made simple, just for you.",
    img: "https://i.ibb.co.com/WvV1nrbz/cloth6.jpg",
  },
];

export default  function Banner() {
  const [index, setIndex] = useState(0);

  // Auto-change every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <div
      className="relative h-[50vh] md:h-[70vh] lg:h-[80vh] w-full bg-cover bg-center bg-no-repeat rounded-lg"
      style={{
        backgroundImage: `url('https://i.ibb.co.com/pjXh6B61/ecommerce.jpg')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between h-full px-6 md:px-8 lg:px-16">
        {/* Left Side - Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-xl md:text-3xl lg:text-5xl font-bold mb-4">
              {current.title}
            </h1>
            <p className="text-sm md:text-lg mb-6 opacity-90 pr-4">
              {current.desc}
            </p>
            <button className="bg-pink-500 text-white px-4 py-1 rounded-lg text-sm md:text-lg  cursor-pointer">
              Buy Now
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Right Side - Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.img}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <Image
              src={current.img}
              alt={current.title}
              width={400}
              height={300}
              className="w-24 md:w-72 lg:w-112 h-24 md:h-40 lg:h-64 object-cover rounded-lg shadow-lg"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}


