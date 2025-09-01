import mysql from 'mysql2/promise';

export async function GET(request) {
  // Create connection
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Nikita@1711',  // replace with your actual password
    database: 'schooldb'
  });

  try {
    // Execute query
    const [rows] = await connection.execute('SELECT * FROM schools'); // replace 'students' with your table
    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  } finally {
    // Close connection
    await connection.end();
  }
}
