import { env } from "../../config/env.config.js";
import {
  register,
  login,
  refreshAccessToken,
  logout,
  getProfile,
} from "./auth.service.js";

// cookie configuration for refresh token
const getRefreshCookieOption = () => ({
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: "strict",
  maxAge: 1 * 24 * 60 * 60 * 1000, // 1 day
});

// HANDLE GET CURRENT USER PROFILE REQUEST
export const getMeController = async (req, res, next) => {
  try {
    const user = await getProfile(req.user.id);

    return res.status(200).json({
      status: "success",
      message: "Data profil berhasil diambil",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// HANDLE REGISTER REQUEST
export const registerController = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // validate required fields
    if (!name || !email || !password) {
      const error = new Error("Nama, email, dan password wajib diisi.");
      error.statusCode = 400;
      throw error;
    }

    const user = await register({ name, email, password });

    return res.status(201).json({
      status: "success",
      message: "Registrasi berhasil",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// HANDLE LOGIN REQUEST
export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const error = new Error("Email atau password wajib diisi.");
      error.statusCode = 400;
      throw error;
    }

    const { user, accessToken, refreshToken } = await login({
      email,
      password,
    });

    res.cookie("refreshToken", refreshToken, getRefreshCookieOption());

    return res.status(200).json({
      status: "success",
      message: "Login berhasil",
      data: {
        user,
        accessToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

// HANDLE REFRESH ACCESS TOKEN REQUEST
export const refreshTokenController = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    const { accessToken } = await refreshAccessToken(token);

    return res.status(200).json({
      status: "success",
      message: "Access token berhasil di perbarui.",
      data: {
        accessToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

// HANDLE LOGOUT REQUEST
export const logoutController = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken;
    await logout(token);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: env.nodeEnv === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      status: "success",
      message: "Logout berhasil",
    });
  } catch (error) {
    next(error);
  }
};
