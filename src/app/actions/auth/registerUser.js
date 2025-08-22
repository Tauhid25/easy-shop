"use server";
import bcrypt from "bcrypt";
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";

export const registerUser = async ({ name, email, password }) => {
  try {
    const db = await dbConnect();
    const userCollection = db.collection(collectionNamesObj.userCollection);

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const existingUser = await userCollection.findOne({ email });
    if (existingUser) {
      return { success: false, message: "User already exists" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await userCollection.insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    return {
      success: true,
      message: "User registered successfully",
      userId: result.insertedId.toString(),
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
