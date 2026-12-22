import mysql from "mysql2/promise";
import { env } from "./env.config.js";

const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// DATABASE CONNECTION TEST
export async function testDatabaseConnection() {
  // acquire a connection from the pool
  const connection = await pool.getConnection();

  // release the connection back to the pool
  connection.release();

  console.log("MySQL connection established");
}

export default pool;
