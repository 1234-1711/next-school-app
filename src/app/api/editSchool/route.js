import { query } from '../../../../lib/db';

export async function PUT(request) {
  try {
    const data = await request.json(); // expect JSON, not formData
    const { id, name, address, city, state, contact, email_id } = data;

    const result = await query({
      query: `
        UPDATE schools 
        SET name=?, address=?, city=?, state=?, contact=?, email_id=?
        WHERE id=?
      `,
      values: [name, address, city, state, contact, email_id, id],
    });

    return new Response(JSON.stringify({ success: true, result }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
