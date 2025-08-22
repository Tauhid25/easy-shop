"use client";
import React, { useState } from "react";
import Link from "next/link";
import { registerUser } from "@/app/actions/auth/registerUser";
import SocialLogin from "@/app/login/components/SocialLogin";

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    const res = await registerUser({ name, email, password });

    if (res.success) {
      setFeedback("✅ Registration successful. Please login!");
      form.reset();
    } else {
      setFeedback(`❌ ${res.message}`);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-8">
      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-bold">Name</span>
        </div>
        <input
          type="text"
          name="name"
          placeholder="Type here"
          className="input input-bordered w-full"
          required
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-bold">Email</span>
        </div>
        <input
          type="email"
          name="email"
          placeholder="Type here"
          className="input input-bordered w-full"
          required
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <span className="label-text font-bold">Password</span>
        </div>
        <input
          type="password"
          name="password"
          placeholder="Type here"
          className="input input-bordered w-full"
          required
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full h-12 bg-pink-500 text-white font-bold cursor-pointer rounded-lg mt-4"
      >
        {loading ? "Registering..." : "Register"}
      </button>

      {feedback && <p className="text-center mt-2">{feedback}</p>}

      <p className="text-center">Or Login with</p>
      <SocialLogin />

      <p className="text-center">
        Already have an account?{" "}
        <Link href="/login" className="text-pink-500 font-bold">
          Login
        </Link>
      </p>
    </form>
  );
}
