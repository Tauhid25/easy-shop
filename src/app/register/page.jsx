import Image from "next/image";

import React from "react";

import RegisterForm from "./components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-8">
      <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-center my-8">Register your account</h1>
      <div className="container mx-auto grid grid-cols-12">
        {/* Left Section */}
        <div className="col-span-12 md:col-span-6 flex justify-center items-center">
          <Image
            className="hidden md:block mb-4"
            src={"/assets/register.jpg"}
            width={460}
            height={500}
            alt={"Authentication Image"}
          />
        </div>

        {/* Right Section */}
        <div className="col-span-12 md:col-span-6 flex justify-center items-center">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
