import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env"
  );
}

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      dbName: process.env.MONGODB_NAME || 'zepraweb',
    };

    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      return mongoose;
    });
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;

// Mongoose Models
const SubscriptionSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now }
});

export const Subscription = mongoose.models.Subscription || mongoose.model("Subscription", SubscriptionSchema, "community_subscriptions");

const DonationSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, required: true },
  type: { type: String, required: true },
  status: { type: String, required: true },
  order_id: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const Donation = mongoose.models.Donation || mongoose.model("Donation", DonationSchema, "project_donations");
