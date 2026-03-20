import { NextResponse } from "next/server";
import clientPromise from "@/database/db";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    const { db } = await clientPromise();

    // Check if admin exists with these credentials
    const admin = await db.collection("admins").findOne({
      email: email.toLowerCase(),
      password: password, // In a real app, use hashed passwords!
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Set a simple session cookie
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        email: admin.email,
      },
    });

    response.cookies.set("admin_session", "is_logged_in", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });

    return response;
  } catch (error: unknown) {
    console.error("Admin Login Error:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
