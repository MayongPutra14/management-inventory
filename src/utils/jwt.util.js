import jwt from "jsonwebtoken";
import { env } from "../config/env.config.js";

// generate short-lived access token
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, env.jwt.accessSecret, {
    expiresIn: env.jwt.accessExpiresIn,
  });
};

// generate logn-lived refresh token
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.jwt.refreshSecret, {
    expiresIn: env.jwt.refreshExpiresIn,
  });
};

// verify incoming access token
export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.jwt.accessSecret);
};

// verify incoming refresh token
export const verifyRefreshToken = (token) => {
  return jwt.verify(token, env.jwt.refreshSecret);
};
