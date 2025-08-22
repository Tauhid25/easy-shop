import Image from "next/image";

import React from "react";

import LoginForm from "./components/LoginForm";

export default function LoginPage() {
  return (
    <div className="px-4 md:px-8 lg:px-16  py-8">
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-center my-8">
        Login to your account
      </h1>
      <div className="container mx-auto grid grid-cols-12">
        {/* Left Section */}
        <div className="col-span-12 md:col-span-6 flex justify-center items-center">
          <Image
            className="hidden md:block mb-4"
            src={"/assets/login.jpg"}
            width={460}
            height={500}
            alt={"Authentication Image"}
          />
        </div>

        {/* Right Section */}
        <div className="col-span-12 md:col-span-6 flex justify-center items-center">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
