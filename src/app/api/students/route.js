import { query } from "@/lib/db";

export async function GET() {
  const students = await query({
    query: "SELECT * FROM students",
    values: [],
  });

  return new Response(JSON.stringify(students), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request) {
  const { fullname, class: className, age } = await request.json();

  // ตรวจสอบค่าเบื้องต้น (optional) — เพิ่มถ้าต้องการ
  // if (!fullname || !className || !Number.isInteger(age)) { ... }

  const insertResult = await query({
    query: "INSERT INTO students (fullname, `class`, age) VALUES (?, ?, ?)",
    values: [fullname, className, age],
  });

  const insertedId = insertResult.insertId;
  const result = insertResult.affectedRows;
  const message = result ? "success" : "error";

  const createdStudent = {
    id: insertedId,
    fullname,
    class: className,
    age,
  };

  return new Response(JSON.stringify({
    message,
    status: result ? 201 : 400,
    student: createdStudent
  }), { status: result ? 201 : 400, headers: { "Content-Type": "application/json" } });
}