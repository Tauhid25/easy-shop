import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-base-200 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-8 text-primary">
          About Easy Shop
        </h1>

        {/* Intro Section */}
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left: Image */}
          <div className="flex-1">
            <Image
              src="/about-banner.jpg" // place an image in public/about-banner.jpg
              alt="About Easy Shop"
              width={600}
              height={400}
              className="rounded-xl shadow-md"
            />
          </div>

          {/* Right: Text */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-semibold text-secondary">
              Your Trusted Online Clothing Store
            </h2>
            <p className="text-base leading-relaxed">
              Easy Shop is your one-stop destination for trendy, high-quality,
              and affordable clothing. We aim to make online shopping simple,
              reliable, and enjoyable by bringing the best fashion to your
              doorstep.
            </p>
            <p className="text-base leading-relaxed">
              From everyday essentials to stylish outfits, Easy Shop ensures you
              always look and feel your best. Our mission is to provide a smooth
              shopping experience with secure payments and quick delivery.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-base-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">✨ Quality</h3>
            <p>We offer only premium clothing that lasts longer.</p>
          </div>

          <div className="p-6 bg-base-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">🚚 Fast Delivery</h3>
            <p>Get your products delivered quickly and safely to your home.</p>
          </div>

          <div className="p-6 bg-base-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">🤝 Customer First</h3>
            <p>Your satisfaction is our top priority at Easy Shop.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
