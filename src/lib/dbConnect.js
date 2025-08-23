
import { MongoClient, ServerApiVersion } from "mongodb";

export const collectionNamesObj = {
    productCollection: "easy_products",
    userCollection: "easy_user",
    bookingCollection: "easy_booking"
}

export default function dbConnect(collectionName) {
    const uri = process.env.NEXT_PUBLIC_MONGODB_URI;
    // Create a MongoClient with a MongoClientOptions object to set the Stable API version
    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });

    return client.db(process.env.DB_NAME).collection(collectionName)
}

// import { MongoClient, ServerApiVersion } from "mongodb";

// export const collectionNamesObj = {
//   productCollection: "easy_products",
//   userCollection: "easy_user",
//   bookingCollection: "easy_booking",
// };

// const uri = process.env.NEXT_PUBLIC_MONGODB_URI;

// if (!uri) {
//   throw new Error("Please add your MongoDB URI to NEXT_PUBLIC_MONGODB_URI");
// }

// let client;
// let clientPromise;

// if (process.env.NODE_ENV === "development") {
//   // Use global to preserve client across hot reloads in dev
//   if (!global._mongoClientPromise) {
//     client = new MongoClient(uri, {
//       serverApi: {
//         version: ServerApiVersion.v1,
//         strict: true,
//         deprecationErrors: true,
//       },
//     });
//     global._mongoClientPromise = client.connect();
//   }
//   clientPromise = global._mongoClientPromise;
// } else {
//   // In production, use a new client
//   client = new MongoClient(uri, {
//     serverApi: {
//       version: ServerApiVersion.v1,
//       strict: true,
//       deprecationErrors: true,
//     },
//   });
//   clientPromise = client.connect();
// }

// /**
//  * Get a MongoDB collection
//  * @param {string} collectionName - The collection name
//  * @returns {Promise<Collection>}
//  */
// export default async function dbConnect(collectionName) {
//   const client = await clientPromise;
//   return client.db(process.env.DB_NAME).collection(collectionName);
// }
