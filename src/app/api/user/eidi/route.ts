import { NextResponse } from "next/server";
import clientPromise from "@/database/db";
import { ObjectId } from "mongodb";

export async function PATCH(req: Request) {
  try {
    const { userId, eidiStatus, proof } = await req.json();

    // Protection: Only allow status update if it's a user submitting proof
    // OR if it's an admin toggling status in dashboard
    const isAdmin = (await req.headers.get("cookie"))?.includes(
      "admin_session=is_logged_in",
    );

    if (!proof && !isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 },
      );
    }

    const { db } = await clientPromise();

    // Determine status:
    // If Admin: use what was sent in request (sent/pending)
    // If Guest: always set/keep as 'pending'
    const finalStatus = isAdmin ? eidiStatus || "sent" : "pending";

    const result = await db
      .collection("users")
      .updateOne(
        { _id: new ObjectId(userId) },
        { $set: { eidiStatus: finalStatus, proof: proof || null } },
      );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Eidi Update Error:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
