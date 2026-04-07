import { NextResponse } from "next/server";
import dbConnect, { Subscription } from "@/app/lib/mongodb";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email address provided." },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    await dbConnect();

    // Check if email already exists
    const existingSub = await Subscription.findOne({ email });

    if (!existingSub) {
      // Insert the email via Mongoose model
      await Subscription.create({ email });
    }

    return NextResponse.json(
      { message: "Successfully subscribed to the Zepra community." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Internal server error processing subscription." },
      { status: 500 }
    );
  }
}
