import { query } from "../../../../lib/db";

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return new Response(JSON.stringify({ error: "ID required" }), { status: 400 });
    }

    await query({
      query: "DELETE FROM schools WHERE id = ?",
      values: [id],
    });

    return new Response(JSON.stringify({ message: "School deleted" }), { status: 200 });
  } catch (error) {
    console.error("Error deleting school:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
