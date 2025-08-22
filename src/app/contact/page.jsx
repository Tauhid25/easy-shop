import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-base-200 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-8 text-primary">
          Contact Us
        </h1>
        <p className="text-center text-base mb-12">
          Have a question or need help? We’d love to hear from you.  
          Reach out using the form below or contact us directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div className="space-y-6 bg-base-100 shadow rounded-lg p-6">
            <h2 className="text-2xl font-semibold text-secondary">Get in Touch</h2>
            <p>
              <span className="font-medium">📍 Address:</span>  
              123 Easy Shop Street, Dhaka, Bangladesh
            </p>
            <p>
              <span className="font-medium">📞 Phone:</span>  
              +880 1234 567 890
            </p>
            <p>
              <span className="font-medium">📧 Email:</span>  
              support@easyshop.com
            </p>
          </div>

          {/* Right: Contact Form */}
          <form className="space-y-4 bg-base-100 shadow rounded-lg p-6">
            <div>
              <label className="block mb-1 font-medium">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="input input-bordered w-full"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Message</label>
              <textarea
                placeholder="Write your message"
                className="textarea textarea-bordered w-full"
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
