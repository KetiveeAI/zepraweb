import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (!MONGODB_URI) {
    console.warn("Please define the MONGODB_URI environment variable inside .env");
  }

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

const DocVersionSchema = new mongoose.Schema({
  slug: { type: String, required: true },
  version: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Compound index to ensure a slug can only have one of each version
DocVersionSchema.index({ slug: 1, version: 1 }, { unique: true });

export const DocVersion = mongoose.models.DocVersion || mongoose.model("DocVersion", DocVersionSchema, "doc_versions");
