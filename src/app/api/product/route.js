import { NextResponse } from "next/server";
import clientPromise from "@/lib/dbConnect";

export async function POST(req) {
  try {
    const body = await req.formData();
    const newProduct = {
      name: body.get("name"),
      description: body.get("description"),
      price: parseFloat(body.get("price")),
      quantity: parseInt(body.get("quantity")),
      createdAt: new Date(),
    };

    const client = await clientPromise;
    const db = client.db("easyShopDB");
    const products = db.collection("products");
    await products.insertOne(newProduct);

    return NextResponse.redirect("/products"); // redirect after success
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
