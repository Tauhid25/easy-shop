"use server";

import bcrypt from "bcrypt";
import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";

export const loginUser = async (payload) => {
  const { email, password } = payload;

  // Connect to DB (await if async)
  const userCollection = await dbConnect(collectionNamesObj.userCollection);

  const user = await userCollection.findOne({ email });
  if (!user) return null;

  // Compare plain password with stored hash
  const isPasswordOK = await bcrypt.compare(password, user.password);
  if (!isPasswordOK) return null;

  return user;
};
