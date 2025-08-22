"use client";
import React from "react";
import { FaFacebookF,  FaTwitter, FaCcVisa, FaCcMastercard, FaCcPaypal } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">Easy Shop</h2>
          <p className="mt-3 text-sm">
            Your one-stop destination for quality fashion, accessories, and more. 
            Shop smart, shop easy!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/products" className="hover:text-white">Products</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Customer Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/returns" className="hover:text-white">Returns</a></li>
            <li><a href="/shipping" className="hover:text-white">Shipping Info</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Stay Connected</h3>
          <div className="flex gap-3 mb-4">
            <a href="https://www.facebook.com/tauhidurrahmanbd" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-blue-500">
              <FaFacebookF />
            </a>
            <a href="https://www.youtube.com/@tauhidbd" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-pink-500">
              <FaYoutube />
            </a>
            <a href="https://x.com/Tauhidbd789" target="_blank" className="p-2 bg-gray-700 rounded-full hover:bg-sky-500">
              <FaTwitter />
            </a>
          </div>
          <p className="text-sm mb-2">Secure Payment Options:</p>
          <div className="flex gap-3 text-2xl">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-100">
        © {new Date().getFullYear()} Easy Shop. All rights reserved.
      </div>
    </footer>
  );
}
