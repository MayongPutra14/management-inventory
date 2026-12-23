// AUTHENTICATION MIDDLEWARE
import { verifyAccessToken } from "../utils/jwt.util.js";
import { createHttpError } from "../utils/httpError.util.js";

// VERIFY ACCESS TOKEN FROM AUTHORIZATION HEADER
export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // If authorization either exists and use Bearer scheme.
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      throw createHttpError("Akes ditolak, token tidak ditemukan.", 401);
    }

    // Extract token string after "Bearer "
    const token = authHeader.split(" ")[1];
    if (!token) {
      throw createHttpError("Akses ditolak, format token tidak valid.", 401);
    }

    // Verify token, Singnature and Expiration.
    let decoded;
    try {
      decoded = verifyAccessToken(token);
    } catch (error) {
      throw createHttpError("Token tidak valid atau sudah kadaluarsa.", 401);
    }

    // Attach decoded user payload to request object.
    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};
