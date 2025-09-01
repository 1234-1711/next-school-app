import { query } from "../../../../lib/db";



export async function POST(req) {
  try {
    const body = await req.json();
    const { name, address, city, state, contact, image, email_id } = body;

    await query({
      query: `INSERT INTO schools (name, address, city, state, contact, image, email_id)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
      values: [name, address, city, state, contact, image, email_id],
    });

    return new Response(JSON.stringify({ message: "School added successfully" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
