import dotenv from "dotenv";

const environtment = process.env.NODE_ENV || "development";

dotenv.config({
  path: `.env.${environtment}`,
});

export const env = {
  nodeEnv: environtment,
  port: Number(process.env.PORT || 5000),
};
