import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // adjust path to your auth config
import dbConnect from "@/lib/dbConnect"; // your MongoDB connection helper
import Product from "@/models/Product";   // your Mongoose Product model

// POST /api/products
export async function POST(req) {
  try {
    // check authentication
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // parse body
    const body = await req.formData(); // because <form method="POST" ...>
    const name = body.get("name");
    const description = body.get("description");
    const price = Number(body.get("price"));
    const quantity = Number(body.get("quantity"));

    // validation
    if (!name || !description || !price || !quantity) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // connect db
    await dbConnect();

    // save product
    const product = await Product.create({
      name,
      description,
      price,
      quantity,
      user: session.user.email, // track who created it
    });

    return NextResponse.json(
      { message: "Product created successfully", product },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
