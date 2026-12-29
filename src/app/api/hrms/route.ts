import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDb, updateDb } from "@/lib/db";
import type { EmployeeRecord } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json({ employees: db.employees });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Employee name is required." }, { status: 400 });
    }
    const employee: EmployeeRecord = {
      id: `emp-${Date.now()}`,
      empCode: `HUS-EMP-${String(Math.floor(10 + Math.random() * 89))}`,
      name,
      role: String(body.role || "Artisan"),
      department: body.department || "Karigar Atelier",
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      monthlySalary: Number(body.monthlySalary || 0),
      attendance: body.attendance || "present",
      joinedAt: String(body.joinedAt || new Date().toISOString().slice(0, 10)),
      status: "active",
    };
    updateDb((db) => {
      db.employees.unshift(employee);
    });
    return NextResponse.json({ employee }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const updated = updateDb((db) => {
      const idx = db.employees.findIndex((e) => e.id === body.id);
      if (idx === -1) return null;
      db.employees[idx] = { ...db.employees[idx], ...body };
      return db.employees[idx];
    });
    if (!updated) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ employee: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  updateDb((db) => {
    db.employees = db.employees.filter((e) => e.id !== id);
  });
  return NextResponse.json({ success: true });
}
