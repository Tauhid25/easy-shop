"use client";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import DarkMoodToggler from "../components/DarkMoodToggler";

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on link click (mobile only)
  const handleNavClick = () => setIsOpen(false);

  // Active link classes
  const navLinkClasses = (href) =>
    pathname === href
      ? "text-pink-600 font-semibold border-b-2 border-pink-600 dark:text-white dark:border-white"
      : "text-black dark:text-white hover:text-pink-600";

  const navMenu = () => (
    <ul className="menu menu-vertical md:menu-horizontal px-1 md:px-2 font-medium">
      <li>
        <Link href="/" className={navLinkClasses("/")} onClick={handleNavClick}>
          Home
        </Link>
      </li>
      <li>
        <Link
          href="/about"
          className={navLinkClasses("/about")}
          onClick={handleNavClick}
        >
          About
        </Link>
      </li>
      <li>
        <Link
          href="/products"
          className={navLinkClasses("/products")}
          onClick={handleNavClick}
        >
          Products
        </Link>
      </li>
      <li>
        <Link
          href="/contact"
          className={navLinkClasses("/contact")}
          onClick={handleNavClick}
        >
          Contact
        </Link>
      </li>
    </ul>
  );

  return (
    <div className="navbar bg-pink-200 shadow-sm px-4 md:px-8 lg:px-16 dark:bg-gray-800 dark:text-white">
      {/* Left side */}
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <button
            className="btn btn-ghost p-2 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          {isOpen && (
            <div className="absolute left-0 mt-2 w-52 bg-base-100 rounded-lg shadow-lg z-50 p-2">
              {navMenu()}
            </div>
          )}
        </div>

        {/* Logo */}
        <Link href="/" className="text-xl">
          <div className="flex items-center space-x-2">
            <Image className="hidden md:block" src="/assets/logo.png" alt="Logo" width={40} height={36} />
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold">
              Easy Shop
            </h1>
          </div>
        </Link>
      </div>

      {/* Center (desktop) */}
      <div className="navbar-center hidden md:flex">{navMenu()}</div>

      {/* Right side */}
      <div className="navbar-end flex items-center gap-4">
        {status === "authenticated" ? (
          <div className="dropdown dropdown-end">
            <div
              role="button"
              className="btn btn-ghost btn-circle avatar"
              tabIndex={0}
            >
              <div className="w-10 rounded-full">
                <Image
                  src={session?.user?.image || "/assets/avatar.jpg"}
                  width={40}
                  height={40}
                  alt="user avatar"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="mt-3 z-10 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52 text-center font-medium"
            >
              <li className="text-center">
                {session?.user?.name || "User"}
              </li>
              <li className="text-center mx-auto">
                <Link className="text-sm font-medium"  href="/dashboard">Dashboard</Link>
              </li>
              <li
                onClick={() => signOut()}
                className="cursor-pointer "
              >
                Logout
              </li>
            </ul>
          </div>
        ) : (
          <Link href="/login" className="btn btn-sm">
            Login
          </Link>
        )}

        {/* 🌙☀️ Theme Toggler */}
        <DarkMoodToggler />
      </div>
    </div>
  );
}
