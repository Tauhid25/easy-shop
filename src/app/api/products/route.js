// import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";

// // POST /api/products
// export async function POST(req) {
//   try {
//     const formData = await req.formData();

//     const newProduct = {
//       name: formData.get("name"),
//       description: formData.get("description"),
//       img: formData.get("img"),
//       price: Number(formData.get("price")),
//       quantity: Number(formData.get("quantity")),
//     };

//     const collection = await dbConnect(collectionNamesObj.productCollection);
//     const result = await collection.insertOne(newProduct);

//     return new Response(JSON.stringify({ insertedId: result.insertedId }), {
//       status: 201,
//     });
//   } catch (error) {
//     console.error("Error inserting product:", error);
//     return new Response(JSON.stringify({ error: "Failed to add product" }), {
//       status: 500,
//     });
//   }
// }

// "use client";
// import { useSession } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function AddProductPage() {
//   const { data: session, status } = useSession();
//   const router = useRouter();
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     if (status === "unauthenticated") {
//       router.push("/login");
//     }
//   }, [status, router]);

//   if (status === "loading") {
//     return <p>Loading...</p>;
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setMessage(""); // reset

//     const formData = new FormData(e.target);
//     try {
//       const res = await fetch("/api/products", {
//         method: "POST",
//         body: formData,
//       });

//       if (res.ok) {
//         setMessage("✅ Product added successfully!");
//         setTimeout(() => {
//           router.push("/products"); // redirect after 1s
//         }, 1000);
//       } else {
//         const data = await res.json();
//         setMessage(`❌ Error: ${data.error || "Failed to add product"}`);
//       }
//     } catch (err) {
//       setMessage("❌ Something went wrong.");
//     }
//   }

//   return (
//     <div className="max-w-lg mx-auto bg-base-100 shadow-md rounded-lg p-6">
//       <h2 className="text-xl font-bold mb-4">Add New Product</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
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

//       {message && (
//         <p className="mt-4 text-center font-medium">
//           {message}
//         </p>
//       )}
//     </div>
//   );
// }

"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AddProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [message, setMessage] = useState("");

  // Redirect unauthenticated users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData(e.target);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        body: formData, // works with FormData
      });

      if (res.ok) {
        setMessage("✅ Product added successfully!");
        e.target.reset(); // Clear form
        setTimeout(() => router.push("/products"), 1000); // Redirect after 1s
      } else {
        const data = await res.json();
        setMessage(`❌ Error: ${data.error || "Failed to add product"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong.");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-base-100 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4 text-center">Add New Product</h2>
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
          type="text"
          name="img"
          placeholder="Product Image URL"
          className="input input-bordered w-full"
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
        <button type="submit" className="btn btn-primary w-full">
          Add Product
        </button>
      </form>

      {message && (
        <p className="mt-4 text-center font-medium text-sm md:text-base">
          {message}
        </p>
      )}
    </div>
  );
}
