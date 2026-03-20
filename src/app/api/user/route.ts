import { NextResponse } from "next/server";
import clientPromise from "@/database/db";
import { ObjectId } from "mongodb";

export async function POST(req: Request) {
  try {
    const { name } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const { db } = await clientPromise();

    // 1. Check if user already exists
    const existingUser = await db.collection("users").findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    });

    if (existingUser) {
      return NextResponse.json({
        success: true,
        alreadyExists: true,
        id: existingUser._id,
        data: existingUser,
      });
    }

    // 2. Insert new user if not exists
    const insertedDoc = {
      name: name.trim(),
      enteredAt: new Date(),
      eidiStatus: "pending",
    };
    const result = await db.collection("users").insertOne(insertedDoc);

    return NextResponse.json({
      success: true,
      id: result.insertedId,
      data: insertedDoc,
    });
  } catch (error: unknown) {
    console.error("Database Error Detail:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
        stack:
          process.env.NODE_ENV === "development" && error instanceof Error
            ? error.stack
            : undefined,
      },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  try {
    // Check for admin session
    const session = (await req.headers.get("cookie"))?.includes(
      "admin_session=is_logged_in",
    );
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { db } = await clientPromise();
    const users = await db.collection("users").find({}).toArray();
    return NextResponse.json({ users });
  } catch (error: unknown) {
    console.error("Database Error Detail:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    // Check for admin session
    const session = (await req.headers.get("cookie"))?.includes(
      "admin_session=is_logged_in",
    );
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const { db } = await clientPromise();
    const result = await db
      .collection("users")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Delete User Error Detail:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
