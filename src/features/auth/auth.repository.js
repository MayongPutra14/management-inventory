import pool from "../../config/database.config.js";

const columnsUser = "id, name, email, role, is_active, updated_at";

// find user by email address
export const findUserByEmail = async (email) => {
  const query = `SELECT ${columnsUser}, password FROM users WHERE email = ? LIMIT 1`;

  const [rows] = await pool.query(query, [email]);
  return rows[0] || null;
};

//find user by id without returning password hash
export const findUserById = async (id) => {
  const query = `SELECT ${columnsUser} FROM users WHERE id = ? LIMIT 1`;

  const [rows] = await pool.query(query, [id]);
  return rows[0] || null;
};

// create new user record in users table
export const createUser = async ({ id, name, email, password, role }) => {
  const query = `INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)`;

  const [result] = await pool.query(query, [id, name, email, password, role]);
  return result;
};

// save refresh token into refresh_tokens table
export const saveRefreshToken = async ({ id, userId, token, expiresAt }) => {
  const query = `INSERT INTO refresh_tokens (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)`;

  const [result] = await pool.query(query, [id, userId, token, expiresAt]);
  return result;
};

// find stored refresh token by token string
export const findRefreshToken = async (token) => {
  const query = `SELECT * FROM refresh_tokens WHERE token = ? LIMIT 1`;

  const [rows] = await pool.query(query, [token]);
  return rows[0] || null;
};

// delete specific refresh token when logging out
export const deleteRefreshToken = async (token) => {
  const query = `DELETE FROM refresh_tokens WHERE token = ?`;

  const [result] = await pool.query(query, [token]);
  return result;
};
