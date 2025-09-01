import { query } from "../../../../lib/db";

export async function GET() {
  try {
    const schools = await query({
      query: "SELECT * FROM schools",
    });
    return new Response(JSON.stringify(schools), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching schools:", error);
    return new Response(JSON.stringify([]), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
