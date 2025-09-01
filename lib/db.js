import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config(); // load .env variables

// Function to run queries
export async function query({ query, values }) {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
  });

  try {
    const [results] = await connection.execute(query, values);
    return results;
  } finally {
    await connection.end(); // close connection
  }
}
