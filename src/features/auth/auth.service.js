import { v4 as uuidv4 } from "uuid";
import {
  findUserByEmail,
  findUserById,
  createUser,
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
} from "./auth.repository.js";
import { createHttpError } from "../../utils/httpError.util.js";
import { hashPassword, comparePassword } from "../../utils/password.util.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.util.js";

// GET CURRENT AUTHENTICATED USER PROFILE
export const getProfile = async (userId) => {
  // find user without password field
  const user = await findUserById(userId);
  if (!user) {
    throw createHttpError("User tidak ditemukan", 404);
  }

  return user;
};

// REGISTER NEW ADMIN USER
export const register = async ({ name, email, password }) => {
  // check if email is already registered
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw createHttpError("Email telah terdaftar", 409);
  }

  // hash plain passwrod before saving
  const hashedPassword = await hashPassword(password);
  const userId = uuidv4();

  // create user with default employee role
  await createUser({
    id: userId,
    name,
    email,
    password: hashedPassword,
    role: "employee",
  });

  // fetch created user without password field
  const newUser = await findUserById(userId);
  return newUser;
};

// LOGIN USER AND ISSUE TOKENS
export const login = async ({ email, password }) => {
  // find user by email
  const user = await findUserByEmail(email);
  if (!user) {
    throw createHttpError("Email atau password tidak valid", 401);
  }

  // verify account is active
  if (!user.is_active) {
    throw createHttpError("Akun tidak aktif", 403);
  }

  // compare icoming password with stored hash
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw createHttpError("Email atau password tidak valid", 401);
  }

  // build jwt payload
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  // generate access and refresh tokens
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  // calculate refresh token expiration (1d)
  const expiresAt = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);

  // store refresh token in database
  await saveRefreshToken({
    id: uuidv4(),
    userId: user.id,
    token: refreshToken,
    expiresAt,
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
};

// REFRESH ACCESS TOKEN
export const refreshAccessToken = async (token) => {
  if (!token) {
    throw createHttpError(
      "Refresh token tidak ditemukan atau tidak valid. Silakan login ulang.",
      401,
    );
  }

  // verify refresh token signature and expiration
  let decoded;
  try {
    decoded = verifyRefreshToken(token);
  } catch {
    throw createHttpError(
      "Sesi Anda telah berakhir. Silakan login kembali untuk melanjutkan.",
      401,
    );
  }

  // check if refresh token exists in database
  const storedToken = await findRefreshToken(token);
  if (!storedToken) {
    throw createHttpError(
      "Sesi Anda telah berakhir. Silakan login kembali untuk melanjutkan.",
      401,
    );
  }

  // check database expiration date
  if (new Date(storedToken.expires_at) < new Date()) {
    await deleteRefreshToken(token);
    throw createHttpError(
      "Sesi Anda telah berakhir. Silakan login kembali untuk melanjutkan.",
      401,
    );
  }

  // verify user still exists and is active
  const user = await findUserById(decoded.id);
  if (!user || !user.is_active) {
    throw createHttpError("Akun Anda tidak aktif atau tidak ditemukan.", 401);
  }

  // issue new access token
  const newAccessToken = generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  // match return key name with controller destructuring
  return { accessToken: newAccessToken };
};

// LOGOUT USER AND REVOKE REFRESH TOKEN
export const logout = async (token) => {
  if (!token) {
    return;
  }

  // delete refresh token from database if present
  await deleteRefreshToken(token);
};
