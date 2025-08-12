import mongoose from "mongoose";

const uri = process.env.MONGODB_CONNECTION_STRING;

if (!uri) {
  throw new Error("❌ MONGODB_CONNECTION_STRING is not defined in .env.local");
}

export async function dbConnect() {
  try {
    const conn = await mongoose.connect(uri);

    return conn;
  } catch (error) {
    console.error(error);
  }
}
