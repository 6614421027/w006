import { query } from "@/lib/db";

export async function GET(request, context) {
  const { id } = await context.params;

  if (!id) {
    return new Response(JSON.stringify({ message: "id missing" }), { status: 400 });
  }

  const rows = await query({
    query: "SELECT * FROM students WHERE id = ?",
    values: [id],
  });

  return new Response(JSON.stringify(rows), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function PUT(request, context) {
  const { id } = await context.params;
  const body = await request.json();

  const { fullname, class: className, age } = body;

  const result = await query({
    query: "UPDATE students SET fullname=?, class=?, age=? WHERE id=?",
    values: [fullname, className, age, id],
  });

  return new Response(JSON.stringify({
    message: result.affectedRows ? "success" : "error",
  }), { status: 200 });
}

export async function DELETE(request, context) {
  const { id } = await context.params;

  const result = await query({
    query: "DELETE FROM students WHERE id=?",
    values: [id],
  });

  return new Response(JSON.stringify({
    message: result.affectedRows ? "success" : "error",
  }), { status: 200 });
}