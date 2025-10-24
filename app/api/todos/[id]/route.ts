import { NextResponse } from "next/server";
import { todosService } from "../data";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  const item = todosService.findOne(id);
  if (!item)
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  // Ensure plain object is returned
  return NextResponse.json(JSON.parse(JSON.stringify(item)));
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const dto = await request.json();
    const updated = todosService.update(params.id, dto);
    if (!updated)
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    // Ensure plain object is returned
    return NextResponse.json(JSON.parse(JSON.stringify(updated)));
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const ok = todosService.remove(params.id);
  if (!ok) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return new NextResponse(null, { status: 204 });
}
