// "use client";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// export default function AddProductPage() {
//   const { data: session, status } = useSession();
//   const router = useRouter();

//   useEffect(() => {
//     if (status === "unauthenticated") {
//       router.push("/login");
//     }
//   }, [status, router]);

//   if (status === "loading") {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div className="max-w-lg mx-auto bg-base-100 shadow-md rounded-lg p-6">
//       <h2 className="text-xl font-bold mb-4">Add New Product</h2>
//       <form action="/api/products" method="POST" className="space-y-4">
//         <input
//           type="text"
//           name="name"
//           placeholder="Product Name"
//           className="input input-bordered w-full"
//           required
//         />
//         <textarea
//           name="description"
//           placeholder="Description"
//           className="textarea textarea-bordered w-full"
//           required
//         />
//             <input
//           type="text"
//           name="img"
//           placeholder="Product image"
//           className="input input-bordered w-full"
//           required
//         />
//         <input
//           type="number"
//           name="price"
//           placeholder="Price"
//           className="input input-bordered w-full"
//           required
//         />
//         <input
//           type="number"
//           name="quantity"
//           placeholder="Quantity"
//           className="input input-bordered w-full"
//           required
//         />
//         <button type="submit" className="btn btn-primary w-full">
//           Add Product
//         </button>
//       </form>
//     </div>
//   );
// }


"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AddProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const name = form.name.value;
    const description = form.description.value;
    const price = form.price.value;
    const quantity = form.quantity.value;
    const file = form.img.files[0];

    if (!file) {
      toast.error("Please select an image");
      setLoading(false);
      return;
    }

    try {
      // Upload image to imgbb
      const formData = new FormData();
      formData.append("image", file);

      const imgbbAPIKey = process.env.NEXT_PUBLIC_IMGBB_KEY;
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbAPIKey}`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      const imageUrl = data.data.url;

      // Send product data to your API
      const productRes = await fetch("/api/products", {
        method: "POST",
        body: JSON.stringify({
          name,
          description,
          img: imageUrl,
          price,
          quantity,
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (productRes.ok) {
        toast.success("Product added successfully!");
        router.push("/products"); // redirect to products page
      } else {
        toast.error("Failed to add product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto bg-base-100 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          className="textarea textarea-bordered w-full"
          required
        />
        <input
          type="file"
          name="img"
          accept="image/*"
          className="input w-full"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          className="input input-bordered w-full"
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          className="input input-bordered w-full"
          required
        />
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
