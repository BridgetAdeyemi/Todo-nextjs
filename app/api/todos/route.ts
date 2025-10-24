import { NextResponse } from "next/server";
import { todosService } from "./data";

export async function GET() {
  const items = todosService.findAll();
  // Ensure plain objects are returned
  return NextResponse.json(JSON.parse(JSON.stringify(items)));
}

export async function POST(request: Request) {
  try {
    const dto = await request.json();
    const created = todosService.create(dto);
    // Ensure plain object is returned
    return NextResponse.json(JSON.parse(JSON.stringify(created)), {
      status: 201,
    });
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}
