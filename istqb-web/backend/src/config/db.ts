import dns from "dns";
import mongoose from "mongoose";

let cachedPromise: Promise<typeof mongoose> | null = null;

export async function connectDB(): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }
  if (cachedPromise) {
    return cachedPromise;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set in environment variables");
  }

  // Resolve SRV reliably on Windows networks where local DNS stub refuses SRV lookups
  if (uri.startsWith("mongodb+srv://") && process.platform === "win32") {
    try {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch {
      // Ignore if environment disallows custom DNS
    }
  }

  mongoose.set("strictQuery", true);
  cachedPromise = mongoose.connect(uri, { bufferCommands: false }).catch((err) => {
    cachedPromise = null;
    throw err;
  });

  const conn = await cachedPromise;
  console.log("[DB] Connected to MongoDB Atlas");
  return conn;
}
