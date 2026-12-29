import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";

export async function GET() {
  const db = readDb();
  return NextResponse.json({ cms: db.cms });
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const cms = updateDb((db) => {
      db.cms = {
        ...db.cms,
        ...body,
        updatedAt: new Date().toISOString(),
      };
      return db.cms;
    });
    return NextResponse.json({ cms });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
