import mongoose from "mongoose";

declare const process: {
  env: Record<string, string | undefined>;
};

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing");
  }

  await mongoose.connect(uri);

  console.log("MongoDB connected successfully");
};